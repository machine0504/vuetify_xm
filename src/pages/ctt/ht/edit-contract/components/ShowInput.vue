<template>
    <v-row class="mx-1">
        <v-col cols="12" class="py-0">
            <v-tabs v-model="tab"
                    right
                    @change="tabChange">
                <v-tab href="#text"
                       class="px-0">
                    文本
                </v-tab>
                <v-tab href="#money"
                       class="px-0">
                    金额大写
                </v-tab>
                <v-tab href="#date"
                       class="px-0">
                    日期
                </v-tab>
            </v-tabs>

            <v-tabs-items v-model="tab">
                <v-tab-item :value="'text'"
                            class="py-2">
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
                </v-tab-item>
                <v-tab-item :value="'money'"
                            class="py-2">
                    <v-row class="ma-2" style=" border: solid 1px rgba(0,0,0,0.2)">
                        <v-col cols="12">
                            <v-text-field v-model="moneyVal"
                                          hide-details
                                          prefix="金额："></v-text-field>
                        </v-col>
                        <v-col cols="12">
                            金额大写：{{ val }}
                        </v-col>
                    </v-row>
                </v-tab-item>
                <v-tab-item :value="'date'"
                            class="py-2">
                    <v-date-picker locale="zh-cn"
                                   full-width
                                   :landscape="$vuetify.breakpoint.smAndUp"
                                   v-model="dateVal">
                    </v-date-picker>
                </v-tab-item>
            </v-tabs-items>
        </v-col>
    </v-row>
</template>

<script>

import moment from 'moment'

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
    watch: {
        moneyVal(val) {
            this.val = this.parseNumToMoneyUppercase(val)
        }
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
        dateVal: {
            get() {
                let time = moment(this.val, 'YYYY[年]M[月]D[日]')
                if (!time.isValid()) {
                    time = moment()
                }
                return time.format('YYYY-MM-DD')
            },
            set(val) {
                this.val = moment(val, 'YYYY-MM-DD').format('YYYY[年]M[月]D[日]')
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

            /*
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
                            date: grItem.date.localeCompare(dwList[index].date) ? dwList[index].date : grItem.date,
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
            return firstPart */

            let firstPart = []
            //第一部分 单位频率排序
            firstPart = dwList.sort(this.sortedByFrequence)
            if(!firstPart||firstPart.length<1){
                firstPart = grList.sort(this.sortedByFrequence)
            }

            return firstPart
        }
    },
    data() {
        return {
            //申请数据排序使用变量
            grDateSortedNum: 3,
            grFrequenceSortedNum: 6,
            otherNum: -1,
            //tab
            tab: 'text',
            //
            moneyVal: '',
        }
    },
    methods: {
        tabChange(tabId) {
            if (tabId === 'date') {
                if (!moment(this.val, 'YYYY[年]M[月]D[日]').isValid()) {
                    this.val = moment().format('YYYY[年]M[月]D[日]')
                }
            } else if (tabId === 'money') {
                if(+this.val ){
                    this.moneyVal = this.val
                }else{
                    this.moneyVal = ''
                }
                this.val = this.parseNumToMoneyUppercase(this.moneyVal)

            }
        },
        parseNumToMoneyUppercase(n) {
            if (!n) {
                return ''
            }
            let fraction = ['角', '分'];
            let digit = [
                '零', '壹', '贰', '叁', '肆',
                '伍', '陆', '柒', '捌', '玖'
            ];
            let unit = [
                ['元', '万', '亿'],
                ['', '拾', '佰', '仟']
            ];
            let head = n < 0 ? '欠' : '';
            n = Math.abs(n);
            let s = '';
            let i = 0;
            for (; i < fraction.length; i++) {
                s += (digit[Math.floor(n * 10 * Math.pow(10, i)) % 10] + fraction[i]).replace(/零./, '');
            }
            s = s || '整';
            n = Math.floor(n);
            for (i = 0; i < unit[0].length && n > 0; i++) {
                var p = '';
                for (var j = 0; j < unit[1].length && n > 0; j++) {
                    p = digit[n % 10] + unit[1][j] + p;
                    n = Math.floor(n / 10);
                }
                s = p.replace(/(零.)*零$/, '').replace(/^$/, '零') + unit[0][i] + s;
            }
            return head + s.replace(/(零.)*零元/, '元')
                .replace(/(零.)+/g, '零')
                .replace(/^整$/, '零元整');
        },
        listItemClick(item) {
            this.val = item.replace(/<br>/g, '\n').replace(/&#12288;/g, '&nbsp;&nbsp;&nbsp;').replace(/&nbsp;/g, ' ')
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
