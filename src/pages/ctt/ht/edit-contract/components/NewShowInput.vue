<template>
    <v-row class="mx-8">
        <v-col cols="12">
            <v-textarea v-model="val"
                        outlined
                        auto-grow
                        single-line
                        clearable
                        hide-details></v-textarea>
            <div class="my-2"
                 v-if="useHistory">历史数据：
            </div>
            <v-list v-show="useHistory && sortedList.length "
                    style="max-height: 170px;overflow:auto; border: solid 1px rgba(0,0,0,0.2)">
                <v-list-item v-for="(item, i) in sortedList"
                             :key="i"
                             dense
                             @click="listItemClick(item)">
                    <v-list-item-icon class="mr-1">
                        <v-icon color="green">mdi-bookmark</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content>
                        <v-list-item-title v-text="item"></v-list-item-title>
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
            if(!this.useHistory){
                return []
            }
            let grList = this.grHistory.filter(item => item.indexOf(this.value) !== -1)
            let dwList = this.dwHistory.filter(item => item.indexOf(this.value) !== -1)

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
                            date: grItem.date.localeCompare(dwList[index].date) ? grItem.date : dwList[index].date
                        }
                        isMatch = true
                        break
                    }
                }

                if (!isMatch) {
                    noRepeat.push(grItem)
                }
            }
            thirdPart = dwList.concat(noRepeat).sort(this.sortedByFrequence)

            return firstPart.concat(secondPart).concat(thirdPart)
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
        sortedByFrequence(a,b){
            if (a.frequence > b.frequence) {
                return 1
            } else if (a.frequence < b.frequence) {
                return -1
            } else {
                return a.date.localeCompare(b.date) ? 1 : -1
            }
        },
        sortedByDate(a,b){
            let res = a.date.localeCompare(b.date)
            if(res !== 0){
                return  res
            }else{
                return a.frequence - b.frequence
            }
        },

    }
}
</script>

<style scoped>

</style>
