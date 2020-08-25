<template>
    <v-row class="mx-8">
        <v-col cols="12">
            <v-textarea v-model="val"
                        outlined
                        auto-grow
                        single-line
                        clearable
                        @click:clear="$emit('input','')"
                        hide-details></v-textarea>
            <div class="my-2"
                 v-if="useHistory">历史数据：
            </div>
            <v-list v-show="useHistory && sortedList.length "
                    style="max-height: 170px;overflow:auto; border: solid 1px rgba(0,0,0,0.2)">
                <v-list-item v-for="(item, i) in sortedList"
                             :key="i"
                             dense
                             @click="listItemClick(item.value)">
                    <v-list-item-icon class="mr-1">
                        <v-icon color="green">mdi-bookmark</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content>
                        <v-list-item-title v-text="item.value"></v-list-item-title>
                    </v-list-item-content>
                </v-list-item>
            </v-list>
        </v-col>
    </v-row>
</template>

<script>

export default {
    name: "showInput",
    props: {
        value: String,
        grHistory: {
            type: Array,
            default() {
                return []
            }
        },
        dwHistory: {
            type: Array,
            default() {
                return []
            }
        },
        useHistory: Boolean,
    },
    computed: {
        val: {
            get() {
                return this.value
            },
            set(val) {
                this.$emit('input', val)
            }
        },
        sortedList() {
            if (!this.useHistory) {
                return []
            }
            let value = this.value || ''
            let grList = this.grHistory.filter(item => item.value.indexOf(value) !== -1)
            let dwList = this.dwHistory.filter(item => item.value.indexOf(value) !== -1)
            // console.log('grList', grList)
            // console.log('dwList', dwList)


            let firstPart = []
            let secondPart = []
            let thirdPart = []
            //第一部分 个人历史日期排序
            grList = grList.sort(this.sortedByDate)
            let notSelectedGrList = grList.splice(this.grDateSortedNum)
            firstPart = grList

            //第二部分 个人剩余历史频率排序
            let notSelectedGrListSortedByFrequence = notSelectedGrList.sort(this.sortedByFrequence)
            notSelectedGrList = notSelectedGrListSortedByFrequence.splice(this.grFrequenceSortedNum)
            secondPart = notSelectedGrListSortedByFrequence

            //第三部分 个人剩余+单位 频率排序
            //去重合并，重复的频率相加
            let noRepeat = []
            for (let grItem of notSelectedGrList) {
                let isMatch = false
                for (let index in dwList) {
                    if (dwList[index].value === grItem.value) {
                        dwList[index] = {
                            value: grItem.value,
                            frequence: grItem.frequence + dwList[index].frequence,
                            date: grItem.date.localeCompare(dwList[index].date) ? dwList[index].date : grItem.date ,
                        }
                        isMatch = true
                        break
                    }
                }

                if (!isMatch) {
                    noRepeat.push(grItem)
                }
            }
            // console.log('单位', dwList, noRepeat)
            dwList.push.apply(dwList, noRepeat)
            thirdPart = dwList.sort(this.sortedByFrequence)

            //拼接最后结果
            firstPart.push.apply(firstPart, secondPart)
            firstPart.push.apply(firstPart, thirdPart)
            return firstPart
        }
    },
    data() {
        return {
            grDateSortedNum: 3,
            grFrequenceSortedNum: 6,
            otherNum: -1,
        }
    },
    methods: {
        listItemClick(item) {
            this.val = item
        },
        keyDownEvent(event) {
            if (event.key === 'Enter') {
                this.addItem()
            }
        },
        sortedByFrequence(a, b) {
            if (a.frequence > b.frequence) {
                return -1
            } else if (a.frequence < b.frequence) {
                return 1
            } else {
                return a.date.localeCompare(b.date) ? 1 : -1
            }
        },
        sortedByDate(a, b) {
            let res = a.date.localeCompare(b.date)
            if (res > 0) {
                return -1
            } else if (res < 0) {
                return 1
            } else {
                return b.frequence - a.frequence
            }
        },

    }
}
</script>

<style scoped>

</style>
