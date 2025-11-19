<template>
    <v-container fluid class="pa-4">
        <!-- 顶部时间筛选卡片 -->
        <v-card outlined class="pa-4 mb-4 filter-card">
            <div class="bit-title mb-4 d-flex align-center">
                <v-icon class="mr-2" color="primary">mdi-view-grid</v-icon>
                多维度测度查询
            </div>
            <v-row class="ma-0">
                <v-col cols="12" sm="6" md="3">
                    <bit-date label="开始时间" auto-grow v-model="cjsj" :today="false"></bit-date>
                </v-col>
                <v-col cols="12" sm="6" md="3">
                    <bit-date label="结束时间" auto-grow v-model="wcsj" :today="false"></bit-date>
                </v-col>
                <v-col cols="12" md="6" class="d-flex align-center justify-end">
                    <v-btn color="primary" class="mr-2" @click="validateAndFetch">
                        <v-icon left>mdi-magnify</v-icon>查询
                    </v-btn>
                    <v-btn class="ml-2" @click="resetFilters">
                        <v-icon left>mdi-broom</v-icon>重置
                    </v-btn>
                </v-col>
            </v-row>

            <!-- 维度内联输入：对齐开始时间，从左到右依次增加 -->
            <v-row class="ma-0 mt-2">
                <!-- 理论业务名称：下拉框 -->
                <v-col v-if="selectedWd.includes('LLYWMC')" cols="12" sm="6" md="3">
                    <v-select dense hide-details outlined :items="llywmcOptions" v-model="dimensionValues.LLYWMC"
                        label="理论业务名称" clearable></v-select>
                </v-col>
                <!-- 实际业务名称：下拉框 -->
                <v-col v-if="selectedWd.includes('SJYWMC')" cols="12" sm="6" md="3">
                    <v-select dense hide-details outlined :items="sjywmcOptions" v-model="dimensionValues.SJYWMC"
                        label="实际业务名称" clearable></v-select>
                </v-col>
                <!-- 建筑结构：下拉框 -->
                <v-col v-if="selectedWd.includes('JZJG')" cols="12" sm="6" md="3">
                    <v-select dense hide-details outlined :items="jzjgOptions" v-model="dimensionValues.JZJG"
                        item-text="dickey"
				        item-value="dicvalue"
                        label="建筑结构" clearable></v-select>
                </v-col>
                <!-- 规划用途：下拉框 -->
                <v-col v-if="selectedWd.includes('GHYT')" cols="12" sm="6" md="3">
                    <v-select dense hide-details outlined :items="ghytOptions" v-model="dimensionValues.GHYT"
                        item-text="dickey"
				        item-value="dicvalue"
                        label="规划用途" clearable></v-select>
                </v-col>
                <!-- 付款节点：下拉框 -->
                <v-col v-if="selectedWd.includes('FKJD')" cols="12" sm="6" md="3">
                    <v-select dense hide-details outlined :items="fkjdOptions" v-model="dimensionValues.FKJD"
                        item-text="dickey"
				        item-value="dicvalue"
                        label="付款节点" clearable></v-select>
                </v-col>
                <!-- 付款用途：下拉框 -->
                <v-col v-if="selectedWd.includes('FKYT')" cols="12" sm="6" md="3">
                    <v-select dense hide-details outlined :items="fkytOptions" v-model="dimensionValues.FKYT"
                        item-text="dickey"
				        item-value="dicvalue"
                        label="付款用途" clearable></v-select>
                </v-col>
                <!-- 交易者性质：下拉框 -->
                <v-col v-if="selectedWd.includes('jyzxz')" cols="12" sm="6" md="3">
                    <v-select dense hide-details outlined :items="grxzOptions" v-model="dimensionValues.jyzxz"
                        item-text="dickey"
				        item-value="dicvalue"
                        label="交易者性质" clearable></v-select>
                </v-col>
                <!-- 时间类型维度：日期输入 -->
                <v-col v-for="k in selectedWd.filter(isTimeKey)" :key="'inline-date-col-' + k" cols="12" sm="6" md="3">
                    <v-text-field dense hide-details outlined type="date" v-model="dimensionValues[k]"
                        :label="getLabel(k)" prepend-inner-icon="mdi-calendar"></v-text-field>
                </v-col>
                <!-- 非时间类型维度：文本输入 -->
                <v-col v-for="k in selectedWd.filter(k => !isTimeKey(k) && k !== 'LLYWMC' && k !== 'SJYWMC'&& k !== 'JZJG'&& k !== 'GHYT'&& k !== 'FKJD'&& k !== 'FKYT'&& k !== 'jyzxz')"
                    :key="'inline-text-col-' + k" cols="12" sm="6" md="3">
                    <v-text-field dense hide-details outlined v-model="dimensionValues[k]"
                        :label="getLabel(k)"></v-text-field>
                </v-col>
            </v-row>

            <!-- chip 选择区 -->
            <v-row class="ma-0 mt-2">
                <v-col cols="12" md="6">
                    <div class="section-title mb-2">维度字段</div>
                    <div class="chip-wrap">
                        <v-chip v-for="opt in dimensionOptions" :key="'wd-' + opt.key" class="ma-1 chip-item"
                            :outlined="!selectedWd.includes(opt.key)" :color="'primary'"
                            :dark="selectedWd.includes(opt.key)" label @click="toggleWd(opt.key)">
                            {{ opt.label }}
                        </v-chip>
                    </div>
                </v-col>

                <v-col cols="12" md="6">
                    <div class="section-title mb-2">测度字段</div>
                    <div class="chip-wrap">
                        <v-chip v-for="opt in measureOptions" :key="'ce-' + opt.key" class="ma-1 chip-item"
                            :outlined="!selectedCe.includes(opt.key)" :color="'primary'"
                            :dark="selectedCe.includes(opt.key)" label @click="toggleCe(opt.key)">
                            {{ opt.label }}
                        </v-chip>
                    </div>
                </v-col>
            </v-row>


        </v-card>

        <!-- 查询结果表格 -->
        <v-card outlined>
            <v-card-title class="py-2">
                查询结果
                <v-spacer></v-spacer>
                <span class="grey--text text--darken-1">共 {{ total }} 条</span>
            </v-card-title>
            <v-card-subtitle class="py-1">
                <div class="result-summary d-flex align-center flex-wrap">
                    <span class="summary-label mr-2">维度条件：</span>
                    <v-chip v-for="k in selectedWd" :key="'sum-' + k" class="ma-1" color="primary" text-color="white"
                        small label>
                        {{ getLabel(k) }}：{{ getDimValueDisplay(k) }}
                    </v-chip>
                </div>
            </v-card-subtitle>
            <v-data-table :headers="tableHeaders" :items="tableData" :items-per-page="pageSize" :page.sync="currPageNo"
                :loading="loading" :server-items-length="total" item-key="__rowKey" class="elevation-1 table-pretty"
                dense fixed-header height="520px" hide-default-footer>
                <template v-slot:loading>
                    <v-skeleton-loader type="table-thead, table-tbody"></v-skeleton-loader>
                </template>
                <template v-slot:no-data>
                    <div class="pa-6 grey--text">暂无数据</div>
                </template>
            </v-data-table>
            <div class="d-flex justify-end pa-4">
                <v-pagination v-model="currPageNo" :length="pageCount" total-visible="7"
                    @input="fetchData"></v-pagination>
                <v-select class="ml-4" dense hide-details style="max-width: 120px" :items="[10, 20, 50, 100]"
                    v-model="pageSize" label="每页条数" @change="onPageSizeChange"></v-select>
            </div>
        </v-card>
    </v-container>
</template>

<script>
export default {
    data() {
        const dimensionOptions = [
            { key: 'LLYWMC', label: '理论业务名称' },
            { key: 'SJYWMC', label: '实际业务名称' },
            { key: 'HDMC', label: '活动名称' },
            { key: 'zt', label: '活动状态' },
            { key: 'CJSJ', label: '活动创建时间（活动提交时间）' },
            { key: 'WCSJ', label: '活动完成时间' },
            { key: 'CJRMC', label: '创建人名称' },
            { key: 'cjrdwmc', label: '创建人单位名称' },
            { key: 'SJLY', label: '数据来源' },
            { key: 'DWQCH', label: '单位全称' },
            { key: 'DWZJMC', label: '单位证件名称' },
            { key: 'DWZJHM', label: '单位证件号码' },
            { key: 'yyzz', label: '营业执照' },
            { key: 'zzjgdm', label: '组织机构代码' },
            { key: 'DWLB', label: '单位类别' },
            { key: 'DWJS', label: '单位角色' },
            { key: 'GRQCH', label: '个人全称' },
            { key: 'ZJLB', label: '个人证件名称' },
            { key: 'ZJHM', label: '个人证件号码' },
            { key: 'GRLB', label: '个人类别' },
            { key: 'jyzxz', label: '交易者性质' },
            { key: 'JYZHJ', label: '交易者户籍' },
            { key: 'JS', label: '个人角色' },
            { key: 'KHYH', label: '开户银行' },
            { key: 'YHZH', label: '银行账号' },
            { key: 'JSYDGHXMMC', label: '建设用地规划项目名称' },
            { key: 'xmzl', label: '项目坐落' },
            { key: 'ZJLB1', label: '资金类别' },
            { key: 'ZDZL', label: '宗地坐落' },
            { key: 'TDYT', label: '宗地用途' },
            { key: 'KFDWMC', label: '开发单位名称' },
            { key: 'XMMC', label: '项目名称' },
            { key: 'ZXQYH', label: '幢小区院号' },
            { key: 'ZZL', label: '幢坐落' },
            { key: 'ZCS', label: '总层数' },
            { key: 'DY', label: '单元' },
            { key: 'FH', label: '室号/部位' },
            { key: 'ZL', label: '坐落' },
            { key: 'JZJG', label: '建筑结构' },
            { key: 'GHYT', label: '规划用途' },
            { key: 'JZMJ', label: '建筑面积' },
            { key: 'FKJD', label: '付款节点' },
            { key: 'FKYT', label: '付款用途' },
            { key: 'JYFQSJ', label: '收付转发起时间' },
            { key: 'SFZWCSJ', label: '收付转完成时间' },
            { key: 'SFZZT', label: '收付转状态' },
            { key: 'ZMZSMC', label: '证明证书名称' },
            { key: 'JYYWZMZSHM', label: '交易业务证明证书号码' },
            { key: 'DJYWZMZSHM', label: '登记业务证明证书号码' },
            { key: 'FKFS', label: '付款方式' },
            { key: 'DKLB', label: '贷款类别' },
            { key: 'HTSXRQ', label: '合同生效日期' },
            { key: 'HTZZRQ', label: '合同终止日期' },
            { key: 'QLQSRQ', label: '权利起始日期' },
            { key: 'QLJSRQ', label: '权利结束日期' }
        ];

        const measureOptions = [
            { key: 'JZMJ', label: '建筑面积' },
            { key: 'TNJZMJ', label: '套内建筑面积' },
            { key: 'FTJZMJ', label: '分摊建筑面积' },
            { key: 'ZDMJ', label: '宗地面积' },
            { key: 'DSJGZJ', label: '地上监管资金' },
            { key: 'DXJGZJ', label: '地下监管资金' },
            { key: 'DXBFJZMJ', label: '地下部分建筑面积' },
            { key: 'QTJZMJ', label: '其它建筑面积' },
            { key: 'GYTDMJ', label: '共有土地面积' },
            { key: 'FTTDMJ', label: '分摊土地面积' },
            { key: 'DYTDMJ', label: '独用土地面积' },
            { key: 'ZSMJ', label: '租室面积' },
            { key: 'nsdj', label: '拟售单价' },
            { key: 'nszj', label: '拟售总价' },
            { key: 'ZDXJ', label: '最低限价' },
            { key: 'JSJE', label: '计税金额' },
            { key: 'SL', label: '税率' },
            { key: 'JMJE', label: '减免金额' },
            { key: 'LZHYE', label: '老账号余额' },
            { key: 'LZHBQFS', label: '老账号本期发生' },
            { key: 'XZHYE', label: '新账号余额' },
            { key: 'XZHBQFS', label: '新账号本期发生' },
            { key: 'PGJG', label: '评估价格' },
            { key: 'CJJG', label: '成交价格' },
            { key: 'SFKJE', label: '首付款金额' },
            { key: 'BZJE', label: '保证金额' },
            { key: 'FZDJGZJJE', label: '非重点监管资金金额' },
            { key: 'WQHTRZJE', label: '网签合同入账金额' },
            { key: 'ZDZJBFE', label: '重点资金拨付额' },
            { key: 'FZDZJBFE', label: '非重点资金拨付额' },
            { key: 'ZDJGZJJYE', label: '重点监管资金余额' },
            { key: 'FZDJGZJJYE', label: '非重点监管资金余额' },
            { key: 'YHXTYE', label: '银行系统余额' },
            { key: 'YCJMJHJ', label: '月成交面积合计' },
            { key: 'YCJMJTB', label: '月成交面积同比' },
            { key: 'YCJMJHB', label: '月成交面积环比' }
        ];
        return {
            cjsj: '',
            wcsj: '',
            dimensionOptions,
            measureOptions,
            llywmcOptions: [],
            sjywmcOptions: [],
            jzjgOptions:localStorage.getItem('tempSelectList')?JSON.parse(localStorage.getItem('tempSelectList')).jzjg:[],
            ghytOptions:localStorage.getItem('tempSelectList')?JSON.parse(localStorage.getItem('tempSelectList')).ghyt:[],
            fkjdOptions:localStorage.getItem('tempSelectList')?JSON.parse(localStorage.getItem('tempSelectList')).fkjd:[],
            fkytOptions:localStorage.getItem('tempSelectList')?JSON.parse(localStorage.getItem('tempSelectList')).fkyt:[],
            grxzOptions:localStorage.getItem('tempSelectList')?JSON.parse(localStorage.getItem('tempSelectList')).grxz:[],
            selectedWd: [dimensionOptions[0]?.key],
            selectedCe: [measureOptions[0]?.key],
            // 维度条件值（key->value）
            dimensionValues: {},
            // 条件补充弹窗
            showConditionDialog: false,
            conditionForm: {},
            missingKeys: [],
            // 时间类型维度键集合
            timeKeys: ['CJSJ', 'WCSJ', 'HTSXRQ', 'HTZZRQ', 'QLQSRQ', 'QLJSRQ', 'JYFQSJ', 'SFZWCSJ'],
            tableHeaders: [],
            tableData: [],
            currPageNo: 1,
            pageSize: 10,
            total: 0,
            loading: false,
        };
    },
    computed: {
        pageCount() {
            if (!this.total) return 0;
            return Math.ceil(this.total / this.pageSize);
        },
    },
    methods: {
        isTimeKey(k) {
            return this.timeKeys.includes(k);
        },
        getLabel(k) {
            const o = this.dimensionOptions.find(d => d.key === k);
            return o ? o.label : k;
        },
        isWdDisabled(key) {
            return this.selectedWd.length === 1 && this.selectedWd.includes(key);
        },
        isCeDisabled(key) {
            return this.selectedCe.length === 1 && this.selectedCe.includes(key);
        },
        toggleWd(key) {
            const idx = this.selectedWd.indexOf(key);
            if (idx >= 0) {
                if (this.selectedWd.length === 1) {
                    this.$message && this.$message.error('维度字段至少保留一个');
                    return;
                }
                this.selectedWd.splice(idx, 1);
                // 移除对应的条件值
                this.$delete ? this.$delete(this.dimensionValues, key) : (delete this.dimensionValues[key]);
            } else {
                this.selectedWd.push(key);
            }
            this.buildHeaders();
        },
        toggleCe(key) {
            const idx = this.selectedCe.indexOf(key);
            if (idx >= 0) {
                if (this.selectedCe.length === 1) {
                    this.$message && this.$message.error('测度字段至少保留一个');
                    return;
                }
                this.selectedCe.splice(idx, 1);
            } else {
                this.selectedCe.push(key);
            }
            this.buildHeaders();
        },
        resetFilters() {
            this.cjsj = '';
            this.wcsj = '';
            this.selectedWd = [this.dimensionOptions[0].key];
            this.selectedCe = [this.measureOptions[0].key];
            this.currPageNo = 1;
            this.pageSize = 10;
            this.tableData = [];
            this.total = 0;
            this.dimensionValues = {};
            this.missingKeys = [];
            this.conditionForm = {};
            this.buildHeaders();
        },
        validateAndFetch() {
            if (!this.cjsj || !this.wcsj) {
                this.$message && this.$message.error('请先选择开始时间与结束时间');
                return;
            }
            if (this.cjsj > this.wcsj) {
                this.$message && this.$message.error('开始时间不能大于结束时间');
                return;
            }
            // 移除弹窗逻辑：直接执行查询
            this.currPageNo = 1;
            this.fetchData();
        },
        openConditionDialog(keys) {
            this.missingKeys = keys.slice();
            this.conditionForm = {};
            keys.forEach(k => { this.conditionForm[k] = this.dimensionValues[k] || ''; });
            this.showConditionDialog = true;
        },
        handleConditionConfirm() {
            const invalid = this.missingKeys.filter(k => !this.conditionForm[k]);
            if (invalid.length) {
                this.$message && this.$message.error('请完善所有维度条件');
                return;
            }
            this.missingKeys.forEach(k => { this.dimensionValues[k] = this.conditionForm[k]; });
            this.showConditionDialog = false;
            this.currPageNo = 1;
            this.fetchData();
        },
        buildHeaders() {
            const wdMap = Object.fromEntries(this.dimensionOptions.map(o => [o.key, o.label]));
            const ceMap = Object.fromEntries(this.measureOptions.map(o => [o.key, o.label]));
            const headers = [];
            // 只展示中文标签，不展示英文字段名
            this.selectedWd.forEach(k => headers.push({ text: wdMap[k] || '', value: k, align: 'start' }));
            this.selectedCe.forEach(k => headers.push({ text: ceMap[k] || '', value: k, align: 'end' }));
            this.tableHeaders = headers;
        },
        onPageSizeChange() {
            this.currPageNo = 1;
            this.fetchData();
        },
        async fetchData() {
            try {
                this.loading = true;
                const payload = {
                    cedus: this.selectedCe,
                    // 维度查询条件（key->value）
                    wdcxtj: this.dimensionValues,
                    //   // 维度顺序（兼容旧入参需求）
                    //   wdcxtjOrder: this.selectedWd.reduce((acc, k, idx) => { acc[k] = String(idx + 1); return acc; }, {}),
                    wcsj: this.wcsj,
                    cjsj: this.cjsj,
                    currPageNo: this.currPageNo,
                    pageSize: this.pageSize,
                };
                const res = await this.$http.post('/zhcxtj/multiDimQuery', payload);
                let list = [];
                let total = 0;
                if (res) {
                    if (Array.isArray(res)) {
                        list = res;
                        total = res.length;
                    } else if (res.list && Array.isArray(res.list)) {
                        list = res.list;
                        total = res.total || res.list.length || 0;
                    } else if (res.data && Array.isArray(res.data.list)) {
                        list = res.data.list;
                        total = res.data.total || res.data.list.length || 0;
                    } else if (res.rows && Array.isArray(res.rows)) {
                        list = res.rows;
                        total = res.totalCount || res.records || res.rows.length || 0;
                    }
                }
                // 生成行主键，避免 v-data-table 警告
                list = (list || []).map((row, i) => ({ __rowKey: i + '-' + (row.id || row.ID || ''), ...row }));
                // 将用户选择/录入的维度值填充到结果行中，保证维度列展示的是选择/录入的值
                if (list && list.length) {
                    this.selectedWd.forEach(k => {
                        const v = this.dimensionValues[k];
                        if (v !== undefined && v !== null && v !== '') {
                            for (let i = 0; i < list.length; i++) {
                                // 仅在原数据未包含或希望以条件值展示时覆盖
                                if (list[i][k] === undefined || list[i][k] === null || list[i][k] === '') {
                                    list[i][k] = v;
                                } else {
                                    // 如果需要强制以条件值展示，取消上面判断，改为始终覆盖：list[i][k] = v;
                                }
                            }
                        }
                    });
                }
                this.tableData = list;
                this.total = Number(total) || list.length;
                if (this.tableHeaders.length === 0) this.buildHeaders();
            } catch (e) {
                console.error(e);
                this.$message && this.$message.error('查询失败');
            } finally {
                this.loading = false;
            }
        },
        getDimValueDisplay(k) {
            const v = this.dimensionValues[k];
            return v ? String(v) : '未填写';
        },
    },
    created() {
        this.buildHeaders();
        this.$http.post('/getYwlbInfo', {
            ywmcxh: 91041
        }).then(res => {
            console.log(res)
            if (res.ywlb && res.ywlb.length > 0) {
                res.ywlb.forEach(v => {
                    this.llywmcOptions.push(v.llywmc)
                })
            }
        })
        this.$http.post('/getYwlbInfo', {
            ywmcxh: 91041
        }).then(res => {
            console.log(res)
            if (res.ywlb && res.ywlb.length > 0) {
                res.ywlb.forEach(v => {
                    this.sjywmcOptions.push(v.sjywmc)
                })
            }
        })
    }
};
</script>

<style scoped lang="scss">
.filter-card {
    background: #f9fbff;
}

.bit-title {
    font-size: 18px;
    font-weight: 600;
    color: #2e3a59;
}

.section-title {
    font-size: 14px;
    font-weight: 600;
}

.chip-item {
    transition: all .2s ease;
}

.chip-selected {
    background-color: #3B94FF !important;
    color: #fff !important;
    border-color: #3B94FF !important;
}

.chip-wrap {
    display: flex;
    flex-wrap: wrap;
}

.chip-unselected {
    background-color: #fff !important;
    color: #3B94FF !important;
    border-color: #3B94FF !important;
}

// 美化结果表格
.table-pretty {
    border-radius: 8px;
    overflow: hidden;
}

.table-pretty .v-data-table-header th {
    background: #f5f7fb;
    color: #2e3a59;
    font-weight: 600;
}

.table-pretty .v-data-table__wrapper tbody tr:nth-child(odd) {
    background: #fcfdff;
}

.table-pretty .v-data-table__wrapper tbody tr:hover {
    background: #eef4ff;
}

// 条件摘要样式
.result-summary {
    padding: 0 16px;
}

.summary-label {
    color: #60708f;
}

.inline-dim-inputs {
    gap: 8px;
}
</style>