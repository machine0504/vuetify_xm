<template>
    <v-container fluid class="pa-4">
        <!-- 顶部时间筛选卡片 -->
        <v-card outlined class="pa-4 mb-4 filter-card">
            <div class="bit-title mb-4 d-flex align-center">
                <v-icon class="mr-2" color="primary">mdi-view-grid</v-icon>
                多维度测度查询
                <v-chip v-if="showSummaryMode" color="green" text-color="white" small class="ml-3">
                    <v-icon small left>mdi-chart-bar</v-icon>汇总模式
                </v-chip>
            </div>
            
            <!-- 查询模式和聚合方式选择 -->
            <v-row class="ma-0 mb-3">
				<v-col cols="12" sm="6" md="3">
				    <bit-date label="开始时间" auto-grow v-model="cjsj" :today="false"></bit-date>
				</v-col>
				<v-col cols="12" sm="6" md="3">
				    <bit-date label="结束时间" auto-grow v-model="wcsj" :today="false"></bit-date>
				</v-col>
                <v-col cols="12" sm="6" md="3">
                    <v-select dense hide-details outlined
                        :items="queryModeOptions"
                        v-model="queryMode"
                        label="查询模式"
                        @change="onQueryModeChange"
                    ></v-select>
                </v-col>
                <v-col cols="12" sm="6" md="3">
                    <v-select dense hide-details outlined
                        :items="aggregationOptions"
                        v-model="selectedAggregation"
                        label="默认聚合方式"
                        :disabled="queryMode === 'detail'"
                    ></v-select>
                </v-col>
            </v-row>

            <!-- 维度内联输入 -->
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
                <v-col cols="12" md="4">
                    <div class="section-title mb-2 d-flex align-center">
                        维度字段
                        <v-tooltip right>
                            <template v-slot:activator="{ on, attrs }">
                                <v-icon small class="ml-1" color="grey" v-bind="attrs" v-on="on">
                                    mdi-information
                                </v-icon>
                            </template>
                            <span>选择作为分组条件的维度字段</span>
                        </v-tooltip>
                    </div>
                    <div class="chip-wrap">
                        <v-chip v-for="opt in dimensionOptions" :key="'wd-' + opt.key" class="ma-1 chip-item"
                            :outlined="!selectedWd.includes(opt.key)" :color="'primary'"
                            :dark="selectedWd.includes(opt.key)" label @click="toggleWd(opt.key)">
                            {{ opt.label }}
                            <v-icon v-if="groupByFields.includes(opt.key)" right small>mdi-group</v-icon>
                        </v-chip>
                    </div>
                </v-col>

                <v-col cols="12" md="4">
                    <div class="section-title mb-2 d-flex align-center">
                        测度字段
                        <v-tooltip right>
                            <template v-slot:activator="{ on, attrs }">
                                <v-icon small class="ml-1" color="grey" v-bind="attrs" v-on="on">
                                    mdi-information
                                </v-icon>
                            </template>
                            <span>选择需要统计的指标字段</span>
                        </v-tooltip>
                    </div>
                    <div class="chip-wrap">
                        <v-chip v-for="opt in measureOptions" :key="'ce-' + opt.key" class="ma-1 chip-item"
                            :outlined="!selectedCe.includes(opt.key)" :color="'primary'"
                            :dark="selectedCe.includes(opt.key)" label @click="toggleCe(opt.key)">
                            {{ opt.label }}
                            <v-icon v-if="opt.aggregation" right small>{{ getAggregationIcon(opt.aggregation) }}</v-icon>
                        </v-chip>
                    </div>
                </v-col>

                <!-- 分组字段选择 -->
                <v-col cols="12" md="4" v-if="queryMode === 'summary'">
                    <div class="section-title mb-2 d-flex align-center">
                        分组字段
                        <v-tooltip right>
                            <template v-slot:activator="{ on, attrs }">
                                <v-icon small class="ml-1" color="grey" v-bind="attrs" v-on="on">
                                    mdi-information
                                </v-icon>
                            </template>
                            <span>选择用于数据分组的维度字段（汇总模式生效）</span>
                        </v-tooltip>
                    </div>
                    <div class="chip-wrap">
                        <v-chip v-for="opt in groupByOptions" :key="'group-' + opt.key" class="ma-1 chip-item"
                            :outlined="!groupByFields.includes(opt.key)" :color="'secondary'"
                            :dark="groupByFields.includes(opt.key)" label @click="toggleGroupBy(opt.key)">
                            {{ opt.label }}
                            <v-icon v-if="groupByFields.includes(opt.key)" right small>mdi-check</v-icon>
                        </v-chip>
                    </div>
                </v-col>
            </v-row>

            <!-- 操作按钮 -->
            <v-row class="ma-0 mt-4">
                <v-col cols="12" class="d-flex align-center justify-end">
                    <v-btn color="primary" class="mr-2" @click="validateAndFetch">
                        <v-icon left>mdi-magnify</v-icon>查询
                    </v-btn>
                    <v-btn class="mr-2" @click="resetFilters">
                        <v-icon left>mdi-broom</v-icon>重置
                    </v-btn>
                    <!-- <v-btn color="success" class="mr-2" @click="exportData" :disabled="tableData.length === 0">
                        <v-icon left>mdi-file-export</v-icon>导出
                    </v-btn> -->
                    <!-- <v-btn color="warning" class="mr-2" @click="toggleShowSummary" v-if="showSummary">
                        <v-icon left>mdi-chart-bar</v-icon>{{ showSummary ? '隐藏汇总' : '显示汇总' }}
                    </v-btn> -->
                </v-col>
            </v-row>
        </v-card>

        <!-- 汇总数据显示 -->
        <v-card v-if="showSummary && summaryData" outlined class="mb-4">
            <v-card-title class="py-2 primary white--text">
                <v-icon left color="white">mdi-chart-box</v-icon>
                数据汇总
            </v-card-title>
            <v-card-text class="pa-4">
                <v-row class="ma-0">
                    <v-col v-for="(summary, field) in summaryData" :key="'summary-' + field" cols="12" sm="6" md="3">
                        <v-card outlined class="pa-3">
                            <div class="text-caption grey--text">{{ getMeasureLabel(field) }}</div>
                            <div class="d-flex align-center mt-2">
                                <div class="flex-grow-1">
                                    <div class="text-h6 primary--text">{{ formatNumber(summary.total) }}</div>
                                    <div class="text-caption">
                                        <span class="mr-2">平均: {{ formatNumber(summary.average) }}</span>
                                        <span>最大: {{ formatNumber(summary.max) }}</span>
                                    </div>
                                </div>
                                <v-chip small :color="getSummaryColor(summary)" dark>
                                    {{ summary.count }}条
                                </v-chip>
                            </div>
                        </v-card>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>

        <!-- 查询结果表格 -->
		<v-card outlined>
			<v-card-title class="py-2">
				<div>
					查询结果
					<v-chip v-if="groupByFields.length > 0" small color="secondary" class="ml-2">
						按 {{ groupByFields.map(f => getLabel(f)).join('、') }} 分组
					</v-chip>
				</div>
				<v-spacer></v-spacer>
				<span class="grey--text text--darken-1">共 {{ total }} 条</span>
			</v-card-title>
			<v-card-subtitle class="py-1">
				<div class="result-summary d-flex align-center flex-wrap">
					<span class="summary-label mr-2">查询条件：</span>
					<v-chip v-for="k in Object.keys(activeFilters)" :key="'sum-' + k" class="ma-1" color="primary" text-color="white" small label>
						{{ getLabel(k) }}：{{ getDimValueDisplay(k) }}
					</v-chip>
				</div>
			</v-card-subtitle>
			<v-data-table :headers="tableHeaders" :items="formattedTableData" :items-per-page="pageSize" :page.sync="currPageNo"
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
				<v-select class="ml-4" dense hide-details style="max-width: 120px" :items="[10, 20, 50, 100, 200]"
					v-model="pageSize" label="每页条数" @change="onPageSizeChange"></v-select>
			</div>
		</v-card>
    </v-container>
</template>

<script>
export default {
    data() {
        // 原有维度选项...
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

        // 测度选项增强（添加聚合方式和单位信息）
        const measureOptions = [
            { key: 'JZMJ', label: '建筑面积', aggregation: 'SUM', unit: '㎡' },
            { key: 'TNJZMJ', label: '套内建筑面积', aggregation: 'SUM', unit: '㎡' },
            { key: 'FTJZMJ', label: '分摊建筑面积', aggregation: 'SUM', unit: '㎡' },
            { key: 'ZDMJ', label: '宗地面积', aggregation: 'SUM', unit: '㎡' },
            { key: 'DSJGZJ', label: '地上监管资金', aggregation: 'SUM', unit: '元' },
            { key: 'DXJGZJ', label: '地下监管资金', aggregation: 'SUM', unit: '元' },
            { key: 'nsdj', label: '拟售单价', aggregation: 'AVG', unit: '元/㎡' },
            { key: 'nszj', label: '拟售总价', aggregation: 'SUM', unit: '元' },
            { key: 'PGJG', label: '评估价格', aggregation: 'AVG', unit: '元' },
            { key: 'CJJG', label: '成交价格', aggregation: 'AVG', unit: '元' },
            { key: 'JSJE', label: '计税金额', aggregation: 'SUM', unit: '元' },
            { key: 'SL', label: '税率', aggregation: 'AVG', unit: '%' },
            { key: 'SFKJE', label: '首付款金额', aggregation: 'SUM', unit: '元' },
            { key: 'BZJE', label: '保证金额', aggregation: 'SUM', unit: '元' },
            { key: 'WQHTRZJE', label: '网签合同入账金额', aggregation: 'SUM', unit: '元' },
            { key: 'ZDJGZJJYE', label: '重点监管资金余额', aggregation: 'SUM', unit: '元' },
            { key: 'YCJMJHJ', label: '月成交面积合计', aggregation: 'SUM', unit: '㎡' },
            { key: 'YCJMJTB', label: '月成交面积同比', aggregation: 'MAX', unit: '%' },
            { key: 'YCJMJHB', label: '月成交面积环比', aggregation: 'MAX', unit: '%' }
        ];

        return {
            cjsj: '',
            wcsj: '',
            dimensionOptions,
            measureOptions,
            llywmcOptions: [],
            sjywmcOptions: [],
            jzjgOptions: localStorage.getItem('tempSelectList') ? JSON.parse(localStorage.getItem('tempSelectList')).jzjg : [],
            ghytOptions: localStorage.getItem('tempSelectList') ? JSON.parse(localStorage.getItem('tempSelectList')).ghyt : [],
            fkjdOptions: localStorage.getItem('tempSelectList') ? JSON.parse(localStorage.getItem('tempSelectList')).fkjd : [],
            fkytOptions: localStorage.getItem('tempSelectList') ? JSON.parse(localStorage.getItem('tempSelectList')).fkyt : [],
            grxzOptions: localStorage.getItem('tempSelectList') ? JSON.parse(localStorage.getItem('tempSelectList')).grxz : [],
            
            // 查询模式：detail-明细模式，summary-汇总模式
            queryMode: 'summary',
            queryModeOptions: [
                { text: '明细模式', value: 'detail' },
                { text: '汇总模式', value: 'summary' }
            ],
            
            // 聚合方式选项
            selectedAggregation: 'AUTO',
            aggregationOptions: [
                { text: '自动选择', value: 'AUTO' },
                { text: '求和(SUM)', value: 'SUM' },
                { text: '平均(AVG)', value: 'AVG' },
                { text: '最大(MAX)', value: 'MAX' },
                { text: '最小(MIN)', value: 'MIN' }
            ],
            
            selectedWd: ['SJYWMC', 'JZJG', 'GHYT','jyzxz'],
            selectedCe: ['JZMJ', 'TNJZMJ', 'CJJG'],
            
            // 分组字段（汇总模式使用）
            groupByFields: ['SJYWMC', 'JZJG', 'GHYT','jyzxz'],
            
            // 维度条件值
            dimensionValues: {},
            
            // 时间类型维度键集合
            timeKeys: ['CJSJ', 'WCSJ', 'HTSXRQ', 'HTZZRQ', 'QLQSRQ', 'QLJSRQ', 'JYFQSJ', 'SFZWCSJ'],
            
            tableHeaders: [],
            tableData: [],
            summaryData: null,  // 汇总数据
            showSummary: true,  // 是否显示汇总卡片
            
            currPageNo: 1,
            pageSize: 20,
            total: 0,
            loading: false,
            
            // 缓存当前活跃的过滤器（用于显示）
            activeFilters: {}
        };
    },
    computed: {
        pageCount() {
            if (!this.total) return 0;
            return Math.ceil(this.total / this.pageSize);
        },
        groupByOptions() {
            // 分组字段只能从已选择的维度字段中选择
            return this.dimensionOptions.filter(opt => this.selectedWd.includes(opt.key));
        },
        showSummaryMode() {
            return this.queryMode === 'summary';
        },
		// 新增：格式化后的表格数据
		formattedTableData() {
			return this.tableData.map(row => {
				const formattedRow = { ...row };
				
				// 格式化测度字段
				this.selectedCe.forEach(field => {
					if (formattedRow[field] !== undefined) {
						formattedRow[field] = this.formatCellValue(formattedRow[field], field);
					}
				});
				
				return formattedRow;
			});
		}
    },
    methods: {
        isTimeKey(k) {
            return this.timeKeys.includes(k);
        },
        getLabel(k) {
            const o = this.dimensionOptions.find(d => d.key === k);
            return o ? o.label : k;
        },
        getMeasureLabel(key) {
            const o = this.measureOptions.find(m => m.key === key);
            return o ? o.label : key;
        },
        getAggregationIcon(agg) {
            const icons = {
                'SUM': 'mdi-plus-box',
                'AVG': 'mdi-chart-line',
                'MAX': 'mdi-arrow-up',
                'MIN': 'mdi-arrow-down',
                'COUNT': 'mdi-counter'
            };
            return icons[agg] || 'mdi-chart-bar';
        },
        toggleWd(key) {
            const idx = this.selectedWd.indexOf(key);
            if (idx >= 0) {
                if (this.selectedWd.length === 1) {
                    this.$message && this.$message.error('维度字段至少保留一个');
                    return;
                }
                this.selectedWd.splice(idx, 1);
                // 如果也从分组字段中移除
                this.removeGroupBy(key);
                // 移除对应的条件值
                this.$delete(this.dimensionValues, key);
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
        toggleGroupBy(key) {
            const idx = this.groupByFields.indexOf(key);
            if (idx >= 0) {
                this.groupByFields.splice(idx, 1);
            } else {
                // 确保分组字段是已选择的维度字段
                if (this.selectedWd.includes(key)) {
                    this.groupByFields.push(key);
                }
            }
        },
        removeGroupBy(key) {
            const idx = this.groupByFields.indexOf(key);
            if (idx >= 0) {
                this.groupByFields.splice(idx, 1);
            }
        },
        resetFilters() {
            this.cjsj = '';
            this.wcsj = '';
            this.selectedWd = ['SJYWMC', 'JZJG', 'GHYT','jyzxz'];
            this.selectedCe = ['JZMJ', 'TNJZMJ', 'CJJG'];
            this.groupByFields = ['SJYWMC', 'JZJG', 'GHYT','jyzxz'];
            this.currPageNo = 1;
            this.pageSize = 20;
            this.tableData = [];
            this.summaryData = null;
            this.total = 0;
            this.dimensionValues = {};
            this.activeFilters = {};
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
            
            // 构建活跃的过滤器（用于显示）
            this.activeFilters = {};
            Object.keys(this.dimensionValues).forEach(key => {
                if (this.dimensionValues[key] !== undefined && 
                    this.dimensionValues[key] !== null && 
                    this.dimensionValues[key] !== '') {
                    this.activeFilters[key] = this.dimensionValues[key];
                }
            });
            
            this.currPageNo = 1;
            this.fetchData();
        },
        onQueryModeChange() {
            if (this.queryMode === 'detail') {
                // 明细模式，清空分组字段
                this.groupByFields = [];
            } else {
                // 汇总模式，默认选择前几个维度作为分组
                if (this.groupByFields.length === 0 && this.selectedWd.length > 0) {
                    this.groupByFields = this.selectedWd.slice(0, Math.min(4, this.selectedWd.length));
                }
            }
            this.buildHeaders();
        },
        toggleShowSummary() {
            this.showSummary = !this.showSummary;
        },
        // 修改buildHeaders方法，确保value正确
		buildHeaders() {
			const wdMap = Object.fromEntries(this.dimensionOptions.map(o => [o.key, o.label]));
			const ceMap = Object.fromEntries(this.measureOptions.map(o => [o.key, o.label]));
			const headers = [];
			
			// 确定要显示的维度字段
			let displayWd = [];
			if (this.showSummaryMode && this.groupByFields.length > 0) {
				// 汇总模式：显示分组字段
				displayWd = this.groupByFields;
			} else {
				// 明细模式：显示所有选择的维度字段
				displayWd = this.selectedWd;
			}
			
			// 添加维度字段表头
			displayWd.forEach(k => {
				headers.push({ 
					text: wdMap[k] || '', 
					value: k, 
					align: 'start',
					class: 'group-header'
				});
			});
			
			// 显示测度字段
			this.selectedCe.forEach(k => {
				const measure = this.measureOptions.find(m => m.key === k);
				let text = ceMap[k] || '';
				if (measure && measure.unit) {
					text += `(${measure.unit})`;
				}
				headers.push({ 
					text: text, 
					value: k, 
					align: 'end',
					class: 'measure-header',
					sortable: true
				});
			});
			
			this.tableHeaders = headers;
		},
        onPageSizeChange() {
            this.currPageNo = 1;
            this.fetchData();
        },
        // 修改formatNumber方法，只返回格式化后的数字（不带单位）
		formatNumber(num) {
			if (num === undefined || num === null) return '-';
			if (typeof num !== 'number') num = parseFloat(num);
			if (isNaN(num)) return '-';
			
			// 根据数值大小选择合适的格式
			if (Math.abs(num) >= 100000000) {
				return (num / 100000000).toFixed(2) + '亿';
			} else if (Math.abs(num) >= 10000) {
				return (num / 10000).toFixed(2) + '万';
			} else if (Math.abs(num) >= 1000) {
				return num.toLocaleString('zh-CN', { 
					minimumFractionDigits: 0,
					maximumFractionDigits: 2 
				});
			} else {
				return num.toFixed(2);
			}
		},
         // 修改formatCellValue方法
		formatCellValue(value, field) {
			if (value === undefined || value === null) return '-';
			
			const measure = this.measureOptions.find(m => m.key === field);
			if (!measure) return value;
			
			// 如果是数字，进行格式化
			if (typeof value === 'number' || !isNaN(value)) {
				const num = parseFloat(value);
				if (isNaN(num)) return value;
				
				// 根据字段类型决定小数位数和单位
				if (measure.unit === '㎡') {
					return num.toFixed(2) + ' ㎡';
				} else if (measure.unit === '元') {
					return this.formatNumber(num) + ' 元';
				} else if (measure.unit === '%') {
					return num.toFixed(2) + '%';
				} else if (measure.unit === '元/㎡') {
					return this.formatNumber(num) + ' 元/㎡';
				} else {
					return this.formatNumber(num);
				}
			}
			
			return value;
		},
        getSummaryColor(summary) {
            if (!summary || !summary.count) return 'grey';
            if (summary.count > 100) return 'green';
            if (summary.count > 50) return 'blue';
            return 'orange';
        },
        // 修改fetchData方法
		async fetchData() {
			try {
				this.loading = true;
				
				// 构建维度查询条件（过滤掉空值）
				const wdcxtj = {};
				Object.keys(this.dimensionValues).forEach(key => {
					const value = this.dimensionValues[key];
					if (value !== undefined && value !== null && value !== '') {
						wdcxtj[key] = value;
					}
				});
				
				const payload = {
					cedus: this.selectedCe,
					wdcxtj: wdcxtj,
					cjsj: this.cjsj,
					wcsj: this.wcsj,
					currPageNo: this.currPageNo,
					pageSize: this.pageSize,
					groupByFields: this.showSummaryMode ? this.groupByFields : [],
					selectedWd: this.selectedWd
				};
				
				console.log('发送查询参数:', payload);
				
				const res = await this.$http.post('/zhcxtj/multiDimQuery', payload);
				console.log('查询返回结果:', res);
				
				if (res) {
					const list = res.rows || [];
					const summary = res.summary || null;
					
					console.log('查询返回结果list:', list);
					// 处理返回数据
					let processedList = (list || []).map((row, i) => {
						const rowData = { __rowKey: i + '-' + Date.now() };
						console.log('查询返回结果rowData:', rowData);
						// 复制所有字段
						Object.keys(row).forEach(key => {
							rowData[key] = row[key];
						});
						
						return rowData;
					});
					
					console.log('处理后的表格数据:', processedList);
					console.log('当前表头:', this.tableHeaders);
					
					this.tableData = processedList;
					this.total = res.totalCount || 0;
					this.summaryData = summary;
					
					// 确保表头已构建
					if (this.tableHeaders.length === 0) {
						this.buildHeaders();
					}
					
					this.$message && this.$message.success('查询成功');
				} else {
					const msg = res ? res.msg : '请求失败';
					this.$message && this.$message.error(msg || '查询失败');
				}
				
			} catch (e) {
				console.error('查询失败:', e);
				this.$message && this.$message.error('查询失败: ' + (e.message || '网络错误'));
			} finally {
				this.loading = false;
			}
		},
        async exportData() {
            try {
                this.$message && this.$message.info('正在导出数据...');
                
                // 构建导出参数（通常需要调用专门的导出接口）
                const wdcxtj = {};
                Object.keys(this.dimensionValues).forEach(key => {
                    const value = this.dimensionValues[key];
                    if (value !== undefined && value !== null && value !== '') {
                        wdcxtj[key] = value;
                    }
                });
                
                const exportParams = {
                    cedus: this.selectedCe,
                    wdcxtj: wdcxtj,
                    cjsj: this.cjsj,
                    wcsj: this.wcsj,
                    groupByFields: this.showSummaryMode ? this.groupByFields : [],
                    fileName: `多维查询_${new Date().toISOString().slice(0, 10)}.xlsx`
                };
                
                // 这里调用后端导出接口
                const response = await this.$http.post('/zhcxtj/exportMultiDimQuery', exportParams, {
                    responseType: 'blob'
                });
                
                // 创建下载链接
                const url = window.URL.createObjectURL(new Blob([response]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', exportParams.fileName);
                document.body.appendChild(link);
                link.click();
                link.remove();
                
                this.$message && this.$message.success('导出成功');
            } catch (e) {
                console.error('导出失败:', e);
                this.$message && this.$message.error('导出失败');
            }
        },
        getDimValueDisplay(k) {
            const v = this.activeFilters[k] || this.dimensionValues[k];
            if (Array.isArray(v)) {
                return v.join(', ');
            }
            return v ? String(v) : '未填写';
        }
    },
    created() {
        this.buildHeaders();
        // 获取业务名称选项
        this.$http.post('/getYwlbInfo', { ywmcxh: 91041 }).then(res => {
            if (res.ywlb && res.ywlb.length > 0) {
                res.ywlb.forEach(v => {
                    if (v.llywmc) this.llywmcOptions.push(v.llywmc);
                    if (v.sjywmc) this.sjywmcOptions.push(v.sjywmc);
                });
            }
        });
    },
    watch: {
        selectedWd(newWd) {
            // 同步更新分组字段，确保分组字段是已选择的维度字段的子集
            this.groupByFields = this.groupByFields.filter(f => newWd.includes(f));
        },
        queryMode(newMode) {
            if (newMode === 'summary' && this.groupByFields.length === 0 && this.selectedWd.length > 0) {
                // 汇总模式下，如果没有分组字段，默认选择前几个
                this.groupByFields = this.selectedWd.slice(0, Math.min(3, this.selectedWd.length));
            }
        }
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
    cursor: pointer;
}

.chip-wrap {
    display: flex;
    flex-wrap: wrap;
    max-height: 150px;
    overflow-y: auto;
    padding: 4px;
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

.table-pretty .v-data-table-header th.group-header {
    background: #e3f2fd;
    border-left: 2px solid #2196f3;
}

.table-pretty .v-data-table-header th.measure-header {
    background: #f3e5f5;
    border-left: 2px solid #9c27b0;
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
    font-weight: 600;
}
</style>