<template>
  <div class="page-container">
    <!-- 标题与查询类型切换 -->
    <div class="header">
      <div class="title">
        <div class="title-icon">
          <img src='../../assets/reportform.png' alt="报表图标"/>
        </div>
        <div class="title-text">查询统计</div>
      </div>
      <div class="query-type">
		<div
		  class="green-btn"
		  @click="dataSysn()"
		>
		  数据同步
		</div>
        <div 
          class="type-btn" 
          :class="{ active: queryType === 'comprehensive' }" 
          @click="switchQueryType('comprehensive')"
        >
          综合查询统计
        </div>
        <div 
          class="type-btn" 
          :class="{ active: queryType === 'project' }" 
          @click="switchQueryType('project')"
        >
          项目查询统计
        </div>
      </div>
    </div>

    <!-- 查询条件区域 -->
    <v-card class="query-section">
      <v-card-title class="section-title">
        <v-icon left>mdi-filter</v-icon>查询条件
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text>
        <v-row dense>
          <v-col cols="12" sm="6" md="4">
            <v-text-field 
              v-model="searchInfo.developer" 
              dense 
              label="开发企业" 
              outlined
			  clearable
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="4">
            <v-text-field 
              v-model="searchInfo.projectName" 
              dense 
              label="项目名称" 
              outlined
			  clearable
            ></v-text-field>
          </v-col>
          <v-col v-if="queryType === 'comprehensive'" cols="12" sm="6" md="4">
            <v-text-field 
              v-model="searchInfo.fwzl" 
              dense 
              label="坐落" 
              outlined
			  clearable
            ></v-text-field>
          </v-col>
		  <v-col v-else cols="12" sm="6" md="4">
		    <v-text-field 
		      v-model="searchInfo.building" 
		      dense 
		      label="楼幢" 
		      outlined
			  clearable
		    ></v-text-field>
		  </v-col>
          
          <!-- 综合查询统计特有的条件 -->
          <template v-if="queryType === 'comprehensive'">
				<v-col cols="12" sm="6" md="4">
				  <v-select 
					v-model="searchInfo.businessStatus" 
					:items="businessStatusOptions" 
					item-text="label" 
					item-value="value" 
					dense 
					label="业务状态"
					outlined
					@change="ywztchange"
				  ></v-select>
				</v-col>
			    <v-col cols="12" sm="6" md="4">
				  <v-select 
					  v-model="searchInfo.qxmc" 
					  item-text="dickey"
					  item-value="dickey"  
					  :items="xzqhdmArr"
					  :noDefault='true'
					  dense 
					  label="所属区县"
					  outlined
					  class="business-type-select"
				   ></v-select>
			    </v-col>
				<v-col cols="12" sm="6" md="4">
				  <v-select 
					v-model="searchInfo.businessType" 
					:items="businessTypeOptions" 
					item-text="label"
					item-value="value" 
					dense 
					label="业务类型"
					outlined
					class="business-type-select"
				  ></v-select>
				</v-col>
          </template>
        </v-row>
        
        <!-- 日期查询区域 -->
    <div class="date-query-type" v-if="queryType === 'comprehensive'">
      <span>查询日期：</span>
      <div class="date-radio-group">
        <label class="date-radio">
          <input 
            type="radio" 
            v-model="dateQueryType" 
            value="netSign" 
          /> 按网签时间查询
        </label>
        <label class="date-radio">
          <input 
            type="radio" 
            v-model="dateQueryType" 
            value="record" 
            checked 
          /> 按备案时间查询
        </label>
      </div>
    </div>
    
        <div class="date-query-type" v-if="queryType === 'comprehensive'">
          <v-row dense>
            <v-col cols="12" sm="6" md="4">
              <v-menu
                v-model="startDateMenu"
                :close-on-content-click="false"
                transition="scale-transition"
                offset-y
                max-width="290px"
                min-width="auto"
              >
                <template v-slot:activator="{ on }">
                  <v-text-field 
                    dense 
                    v-model="searchInfo.startDate" 
                    :label="dateQueryType === 'netSign' ? '网签起始时间' : '备案起始时间'"
                    readonly 
                    v-on="on" 
                    outlined
					clearable
                  ></v-text-field>
                </template>
                <v-date-picker 
                  :first-day-of-week="0"
                  locale="zh-cn" 
                  v-model="searchInfo.startDate" 
                  @input="startDateMenu = false"
                ></v-date-picker>
              </v-menu>
            </v-col>
            
            <v-col cols="12" sm="6" md="4">
              <v-menu
                v-model="endDateMenu"
                :close-on-content-click="false"
                transition="scale-transition"
                offset-y
                max-width="290px"
                min-width="auto"
              >
                <template v-slot:activator="{ on }">
                  <v-text-field 
                    dense 
                    v-model="searchInfo.endDate" 
                    :label="dateQueryType === 'netSign' ? '网签截止时间' : '备案截止时间'"
                    readonly 
                    v-on="on" 
                    outlined
					clearable
                  ></v-text-field>
                </template>
                <v-date-picker 
                  :first-day-of-week="0"
                  locale="zh-cn" 
                  v-model="searchInfo.endDate" 
                  @input="endDateMenu = false"
                ></v-date-picker>
              </v-menu>
            </v-col>
			<v-col cols="12" sm="6" md="4">
			  <v-select 
				v-model="searchInfo.hdfqqd" 
				:items="hdfqqdOptions" 
				item-text="label"
				item-value="value" 
				dense 
				label="数据来源"
				outlined
				class="business-type-select"
			  ></v-select>
			</v-col>
          </v-row>
		  
          
          
        </div>
    <!-- 操作按钮放在右下角 -->
    <div class="action-buttons">
      <v-btn outlined @click="reset" class="mr-2">重置</v-btn>
      <v-btn color="primary" @click="queryType === 'comprehensive' ? search() : searchxm()" class="mr-2">查询</v-btn>
    </div>
      </v-card-text>
    </v-card>

    <!-- 字段选择模块（仅综合查询统计显示） -->
    <v-card class="fields-section" v-if="queryType === 'comprehensive'">
      <v-card-title class="section-title">
        <v-icon left>mdi-view-column</v-icon>显示字段
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text>
        <v-row>
          <!-- 客体信息 -->
          <v-col cols="12" md="3">
            <div class="field-group">
              <div class="group-header" @click="collapsed.object = !collapsed.object">
                <v-icon color="primary">mdi-home</v-icon>
                <h3>客体信息</h3>
                <v-spacer></v-spacer>
                <v-icon>
                  {{ collapsed.object ? 'mdi-chevron-down' : 'mdi-chevron-up' }}
                </v-icon>
              </div>
              <v-list dense v-show="!collapsed.object">
                <v-list-item v-for="item in objectInfoFields" :key="item.field">
                  <v-checkbox 
                    :label="item.text" 
                    :value="item.field" 
                    v-model="selectedFields" 
                    hide-details
                    dense
                  ></v-checkbox>
                </v-list-item>
              </v-list>
            </div>
          </v-col>
          
          <!-- 主体信息 -->
          <v-col cols="12" md="3">
            <div class="field-group">
              <div class="group-header" @click="collapsed.subject = !collapsed.subject">
                <v-icon color="primary">mdi-account-group</v-icon>
                <h3>主体信息</h3>
                <v-spacer></v-spacer>
                <v-icon>
                  {{ collapsed.subject ? 'mdi-chevron-down' : 'mdi-chevron-up' }}
                </v-icon>
              </div>
              <v-list dense v-show="!collapsed.subject">
                <v-list-item v-for="item in subjectInfoFields" :key="item.field">
                  <v-checkbox 
                    :label="item.text" 
                    :value="item.field" 
                    v-model="selectedFields" 
                    hide-details
                    dense
                  ></v-checkbox>
                </v-list-item>
              </v-list>
            </div>
          </v-col>
          
          <!-- 业务信息 -->
          <v-col cols="12" md="3">
            <div class="field-group">
              <div class="group-header" @click="collapsed.business = !collapsed.business">
                <v-icon color="primary">mdi-file-document</v-icon>
                <h3>业务信息</h3>
                <v-spacer></v-spacer>
                <v-icon>
                  {{ collapsed.business ? 'mdi-chevron-down' : 'mdi-chevron-up' }}
                </v-icon>
              </div>
              <v-list dense v-show="!collapsed.business">
                <v-list-item v-for="item in businessInfoFields" :key="item.field">
                  <v-checkbox 
                    :label="item.text" 
                    :value="item.field" 
                    v-model="selectedFields" 
                    hide-details
                    dense
                  ></v-checkbox>
                </v-list-item>
              </v-list>
            </div>
          </v-col>
          
          <!-- 汇总信息 -->
          <v-col cols="12" md="3">
            <div class="field-group">
              <div class="group-header" @click="collapsed.summary = !collapsed.summary">
                <v-icon color="primary">mdi-chart-bar</v-icon>
                <h3>汇总信息</h3>
                <v-spacer></v-spacer>
                <v-icon>
                  {{ collapsed.summary ? 'mdi-chevron-down' : 'mdi-chevron-up' }}
                </v-icon>
              </div>
              <v-list dense v-show="!collapsed.summary">
                <v-list-item v-for="item in summaryFields" :key="item.field">
                  <v-checkbox 
                    :label="item.text" 
                    :value="item.field" 
                    v-model="selectedFields" 
                    hide-details
                    dense
                  ></v-checkbox>
                </v-list-item>
              </v-list>
            </div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
	
	<!-- 排序控制区域 -->
	<!-- <v-card class="sort-section" v-if="queryType === 'comprehensive' && tableData.length > 0">
	  <v-card-title class="section-title">
	    <v-icon left>mdi-sort</v-icon>排序设置
	  </v-card-title>
	  <v-divider></v-divider>
	  <v-card-text>
	    <div class="sort-controls">
			<v-row dense>
			  <v-col cols="12" sm="6" md="4">
				  <v-select
					v-model="sortField"
					:items="sortFieldOptions"
					item-text="text"
					item-value="value"
					label="排序字段"
					dense
					outlined
					class="sort-field-select"
				  ></v-select>
			  </v-col>
			  <v-col cols="12" sm="6" md="4">
			  <v-radio-group 
				v-model="sortOrder"
				row
				dense
				class="sort-order-group"
			  >
				<v-radio
				  label="升序"
				  value="ASC"
				  color="primary"
				></v-radio>
				<v-radio
				  label="降序"
				  value="DESC"
				  color="primary"
				></v-radio>
			  </v-radio-group>
			  </v-col>
			  <v-col cols="12" sm="6" md="4">
			  <v-btn
				color="primary"
				@click="addSortRule"
				class="add-sort-btn"
				small
			  >
				<v-icon left>mdi-plus</v-icon>
				添加排序
			  </v-btn>
	          </v-col>
			</v-row>
		 </div>
	    <div class="current-sort-rules" v-if="sortRules.length > 0">
	      <div class="sort-rule-item" v-for="(rule, index) in sortRules" :key="index">
	        <v-chip
	          close
	          @click:close="removeSortRule(index)"
	          color="primary"
	          text-color="white"
	        >
	          {{ getSortFieldText(rule.field) }} ({{ rule.order === 'ASC' ? '升序' : '降序' }})
	        </v-chip>
	      </div>
	    </div>
	  </v-card-text>
	</v-card> -->

    <!-- 结果展示模块 -->
    <v-card class="results-section">
      <v-card-title class="section-title">
        <v-icon left>mdi-table</v-icon>查询结果
        <v-spacer></v-spacer>
        <v-btn 
          color="primary" 
          @click="initiateExport"
          :disabled="tableData.length === 0 || exportInProgress"
        >
          <v-icon left>mdi-file-excel</v-icon>
          {{ exportInProgress ? '导出中...' : '导出' }}
        </v-btn>
		<v-btn v-if="fileInfo && fileInfo.fileuuid" color="primary" @click="downloadExportedFile" class="ml-4">
		  <v-icon left>mdi-file-word</v-icon>
			下载Excel
		</v-btn>
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text>
        <div class="result-container">
          <div v-if="tableData.length > 0" class="table-wrapper">
            <!-- 表格标题行 -->
            <div class="table-title-row">
              {{ queryType === 'comprehensive' ? '综合查询统计' : '项目查询统计' }}
            </div>
            
            <!-- 汇总信息行 - 仅当勾选汇总字段且为综合查询时显示 -->
            <div class="summary-row" v-if="queryType === 'comprehensive' && isSummaryFieldsSelected">
              <div class="summary-cell">
                <span class="summary-value">{{ summaryData }}</span>
              </div>
            </div>
            
            <!-- 表格容器 -->
            <div class="table-container-wrapper">
              <div class="table-container">
                <table class="custom-data-table">
                   <thead>
                    <tr>
					  <th>序号</th>
                      <!-- 动态表头 - 仅综合查询时显示 -->
                      <template v-if="queryType === 'comprehensive'">
                        <th v-for="header in visibleHeaders" :key="header.value">
                          <div class="header-cell">
						    {{ header.text }}
						    <span v-if="isSortableField(header.value)" 
								  class="sort-icon" 
								  @click="toggleHeaderSort(header.value)">
							  <v-icon small>
								{{ 
								  currentSortField === header.value ? 
								  (currentSortOrder === 'shengxu' ? 'mdi-sort-ascending' : 'mdi-sort-descending') : 
								  'mdi-sort'
								}}
							  </v-icon>
							</span>
						  </div>
                        </th>
                      </template>
                      
                      <!-- 固定表头 - 仅项目查询时显示 -->
                      <template v-else>
                        <th v-for="header in projectHeaders" :key="header.value">
                          {{ header.text }}
                        </th>
                      </template>
                    </tr>
                  </thead>
                  <tbody>
					 <!-- 数据行 -->
                    <tr v-for="(item, index) in tableData" :key="index">
                      <td>{{ getRowNumber(index) }}</td>
					  <!-- 综合查询数据行 -->
                      <template v-if="queryType === 'comprehensive'">
                        <td v-for="header in visibleHeaders" :key="header.value">
                          {{ item[header.value] }}
                        </td>
                      </template>
                      
                      <!-- 项目查询数据行 -->
                      <template v-else>
                        <td v-for="header in projectHeaders" :key="header.value">
                          {{ item[header.value] }}
                        </td>
                      </template>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            <div class="custom-pagination-container">
              <div class="pagination-wrapper">
                <v-pagination
                  v-model="currentPage"
                  :length="totalPages"
                  :total-visible="5"
                  previous-text="上一页"
                  next-text="下一页"
                  @input="handlePageChange"
                ></v-pagination>
              </div>
              
              <!-- <div class="page-size-selector">
				<v-select 
				  v-model="currentPageSize" 
				  :items="pageSizeOptions" 
				  dense 
				  label="每页显示条目数"
				  @change="handlePageChange"
				  class="custom-page-size-select"
				 
				:menu-props="{ 
				    attach: null, 
				    offsetY: true, 
				    position: 'bottom',
					overflow: 'visible', 
					nudgeBottom: -10  
				  }" 	
				></v-select>	
              </div> -->
            </div>
				
          </div>
          <div v-else class="empty-state">
            <v-icon large color="grey lighten-1">mdi-database-search</v-icon>
            <div class="empty-text">
              {{ tableLoading ? '数据加载中...' : '请设置查询条件并点击"查询"按钮获取数据' }}
            </div>
          </div>
        </div>
      </v-card-text>
    </v-card>

    <!-- 导出进度弹窗 -->
    <v-dialog v-model="exportDialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="headline">导出进度</v-card-title>
        <v-card-text>
          <v-progress-linear
            v-model="exportProgress"
            height="25"
            color="light-blue"
          >
            <template v-slot:default="{ value }">
              <strong>{{ Math.ceil(value) }}%</strong>
            </template>
          </v-progress-linear>
          <div class="export-status mt-3">
            {{ exportStatus }}
          </div>
        </v-card-text>
        <v-card-actions>
          <v-btn 
            color="primary" 
            text 
            @click="cancelExport"
            v-if="!exportCompleted"
          >
            取消
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn 
            color="primary" 
            text 
            @click="downloadExportedFile"
            v-if="exportCompleted"
          >
            下载文件
          </v-btn>
          <v-btn 
            color="primary" 
            text 
            @click="exportDialog = false"
            v-if="exportCompleted"
          >
            关闭
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { http_no_response } from '@/common/http'

export default {
  name: 'reportforms',
  data() {
    // 修改字段定义，每个字段包含text（显示名称）和value（字段名）
    const objectInfoFields = [
      { text: '区县名称', field: 'countyName' }, 
      { text: '街道号', field: 'streetNo' }, 
      { text: '项目名称', field: 'projectName' }, 
      { text: '楼幢号', field: 'buildingNo' }, 
      { text: '单元号', field: 'unitNo' }, 
      { text: '房号', field: 'roomNo' }, 
      { text: '总层数', field: 'totalFloors' }, 
      { text: '所在楼层', field: 'floor' }, 
      { text: '坐落', field: 'location' }, 
      { text: '建筑结构', field: 'structure' }, 
      { text: '建筑面积', field: 'area' }, 
      { text: '规划用途', field: 'purpose' }, 
      { text: '房屋性质', field: 'propertyType' }, 
      { text: '户型', field: 'layout' }, 
      { text: '装修水平', field: 'decoration' }, 
      { text: '拟售单价', field: 'unitPrice' }, 
      { text: '拟售总价', field: 'nstotalPrice' }
    ];
    
    const subjectInfoFields = [
      { text: '出卖人名称', field: 'sellerName' }, 
      { text: '出卖人证件号码', field: 'sellerId' }, 
      { text: '出卖人联系方式', field: 'sellerPhone' }, 
      { text: '买受人名称', field: 'buyerName' }, 
      { text: '买受人证件号码', field: 'buyerId' }, 
      { text: '买受人联系方式', field: 'buyerPhone' }, 
      { text: '买受人户籍', field: 'buyerResidence' }, 
      { text: '买受人性质', field: 'buyerType' }
    ];
    
    const businessInfoFields = [
      { text: '业务编号', field: 'businessNo' }, 
      { text: '业务类型', field: 'businessType' }, 
      { text: '合同编号', field: 'contractNo' }, 
      { text: '成交总价', field: 'totalPrice' }, 
      { text: '签约均价', field: 'avgPrice' }, 
      { text: '网签时间', field: 'signDate' }, 
      { text: '备案时间', field: 'recordDate' }, 
      { text: '备案证明号', field: 'recordNo' }, 
	  { text: '数据来源', field: 'hdfqqd' },
      { text: '经办人', field: 'handler' }, 
      { text: '审核人', field: 'reviewer' }, 
      { text: '限制情况', field: 'restriction' }
    ];
    
     // 单独定义汇总字段
    const summaryFields = [
      { text: '汇总清单套数', field: 'totalUnits' }, 
      { text: '面积及金额', field: 'totalAreaAmount' }
    ];

    const defaultSelectedFields = [
      'countyName', 'projectName', 'buildingNo', 'unitNo', 'location', 'structure', 
      'area', 'purpose', 'propertyType', 'layout', 'decoration', 'unitPrice',
      'sellerName', 'sellerId', 'buyerName', 'buyerId',
      'businessNo', 'businessType', 'contractNo', 'totalPrice', 'avgPrice', 
      'signDate', 'recordDate', 'recordNo','hdfqqd',
      'totalUnits', 'totalAreaAmount'
    ];
	
	// 项目查询固定表头
    const projectHeaders = [
      { text: '区县名称', value: 'qxmc' },
      { text: '区县行政区划编码', value: 'xzqhdm' },
      { text: '项目名称', value: 'xmmc' },
      { text: '开发企业名称', value: 'kfqymc' },
      { text: '开发企业统一社会信用代码', value: 'kfqytyshxydm' },
      { text: '联系人', value: 'lxr' },
      { text: '联系电话', value: 'lxdh' },
      { text: '预售许可证号', value: 'ysxkzh' },
      { text: '发证时间(YYYYMMDD)', value: 'fzsj' },
      { text: '楼幢序号', value: 'lzxh' },
      { text: '楼幢号', value: 'lzh' },
      { text: '套数', value: 'ts' },
      { text: '面积', value: 'mj' },
      { text: '住宅套数', value: 'zzts' },
      { text: '住宅面积', value: 'zzmj' },
      { text: '本幢批售套数', value: 'bzpsts' },
      { text: '本幢批售面积（㎡）', value: 'bzpsmj' },
      { text: '本幢住宅批售套数', value: 'bzzzpsts' },
      { text: '本幢住宅批售面积（㎡）', value: 'bzzzpsmj' },
      { text: '未售套数（所属开发企业）', value: 'wsts_sskfqy' },
      { text: '未售面积（㎡）（所属开发企业）', value: 'wsmj_sskfqy' },
      { text: '未售住宅套数（所属开发企业）', value: 'wszzts_sskfqy' },
      { text: '未售住宅面积（㎡）（所属开发企业）', value: 'wszzmj_sskfqy' },
      { text: '未售套数（剔除已限制房屋）', value: 'wsts_tcyxzfz' },
      { text: '未售面积（㎡）（剔除已限制房屋）', value: 'wsmj_tcyxzfz' },
      { text: '未售住宅套数（剔除已限制房屋）', value: 'wszzts_tcyxzfz' },
      { text: '未售住宅面积（㎡）（剔除已限制房屋）', value: 'wszzmj_tcyxzfz' },
	  { text: '是否期转现', value: 'sfqzx' }
    ];

    return {
      queryType: 'comprehensive', // 'comprehensive'或'project'
      selectedFields: defaultSelectedFields, // 默认选中常用字段
	  collapsed: {
        object: false, // 客体信息折叠状态
        subject: false, // 主体信息折叠状态
        business: false, // 业务信息折叠状态
        summary: false // 汇总信息折叠状态
      },
    versionType: window.baseConfig.versionType,
    xzqhdmArr:[],
      searchInfo: {
        developer: '',
        projectName: '',
        building: '',
		fwzl:'',
        businessStatus: '',
        businessType: '所有',
		hdfqqd: '所有',
        startDate: '',
        endDate: '',
        bblx: this.queryType === 'comprehensive' ? '117' : '118'
      },
      businessStatusOptions: [
        { label: '已网签', value: '已网签' },
        { label: '已备案', value: '已备案' }
      ],
      businessTypeOptions: ['所有','期房买卖和现房买卖','期房买卖', '现房买卖', '存量房买卖'],
	  hdfqqdOptions: ['所有', '云TT', 'TT'],
    dateQueryType: 'record', // 'netSign'或'record'
    startDateMenu: false,
    endDateMenu: false,
    objectInfoFields,
    subjectInfoFields,
    businessInfoFields,
    summaryFields,
	projectHeaders, // 项目查询固定表头
    
    // 表格相关数据
    tableData: [],
    tableLoading: false,
    totalItems: 0,
    itemsPerPage: 100,
    currentPage: 1,
    options: {},
    tableHeight: '65vh',
	pageSizeOptions: [10, 20, 50, 100], // 支持的每页显示条目数
	currentPageSize: 10, // 当前每页显示条目数
    
    // 新增汇总数据
    summaryData: null,
	fileInfo: {},
	
	// 排序相关属性
    sortRules: [{ field: 'signDate', sortDir: 'jiangxu' }],         // 当前排序规则数组
    sortFieldOptions: [    // 可排序字段选项
      { text: '坐落', value: 'location' },
      { text: '网签时间', value: 'signDate' },
      { text: '备案时间', value: 'recordDate' }
    ],
    currentSortField: 'signDate',   // 当前排序字段
	currentSortOrder: 'jiangxu',       // 当前排序方向
	sortableFields: ['location', 'signDate', 'recordDate'], // 可排序字段列表
    
    // 导出相关状态
    exportInProgress: false,
    exportDialog: false,
    exportProgress: 0,
    exportStatus: '准备导出...',
    exportCompleted: false,
    exportTaskId: null,
    exportFileUrl: null,
    exportPolling: null
    };
  },
  computed: {
    // 动态生成表头（不包含汇总字段）
    visibleHeaders() {
      return this.objectInfoFields
        .concat(this.subjectInfoFields)
        .concat(this.businessInfoFields)
        .filter(field => this.selectedFields.includes(field.field))
        .map(field => ({
          text: field.text,
          value: field.field,
          sortable: false
        }));
    },
    // 检查是否勾选了汇总字段
    isSummaryFieldsSelected() {
      return this.selectedFields.includes('totalUnits') || 
             this.selectedFields.includes('totalAreaAmount');
    },
	// 合并排序规则为后端需要的格式
	sortRulesJson() {
		return JSON.stringify(this.sortRules);
	}
  },
  async created() {
    if(this.versionType.indexOf('北海') != -1){
      this.xzqhdmArr = this.$bit.returnQXArrFn('450500');
	  this.xzqhdmArr = this.xzqhdmArr
	    .filter(item => item.dickey !== '合浦县')  // 移除合浦县
	    .concat({ dickey: '所有' });  // 添加所有选
	  // 如果需要将'所有'放在第一个位置
	  this.xzqhdmArr.unshift({ dickey: '所有' });
    }else if(this.versionType.indexOf('邢台') != -1){
    this.xzqhdmArr = this.$bit.returnQXArrFn('130500');
    }
    this.searchInfo.bblx = '117';
    
    // 添加窗口大小变化监听器
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    // 移除监听器
    window.removeEventListener('resize', this.handleResize);
  },
  watch: {
    options: {
      handler(newVal) {
        this.itemsPerPage = newVal.itemsPerPage;
        this.currentPage = newVal.page;
        this.search();
      },
      deep: true
    }
  },
  methods: {
	/* 排序相关方法 */  
	// 添加排序规则
	  addSortRule() {
	    // 检查是否已存在相同的排序字段
	    const exists = this.sortRules.some(rule => rule.field === this.sortField);
	    
	    if (!exists) {
	      this.sortRules.push({
	        field: this.sortField,
	        sortDir: this.sortOrder
	      });
	    } else {
	      this.$message.warning('该字段已添加排序规则');
	    }
	  },
	  
	  // 移除排序规则
	  removeSortRule(index) {
	    this.sortRules.splice(index, 1);
	  },
	  
	  // 获取字段的显示文本
	  getSortFieldText(field) {
	    const fieldObj = this.sortFieldOptions.find(f => f.value === field);
	    return fieldObj ? fieldObj.text : field;
	  },
	  
	  //TT数据同步接口调用
	  async dataSysn(){
		 await this.$http.post('/adiAllPost/datasyn-ttdescartes-sd',{ywbh:""}).then(resp => {
			 if(resp==0){
				this.$message.success('数据同步成功!'); 
			 }else{
				this.$message.error('数据同步失败，请重试！'); 
			 }
		 }).catch(async err => {
			this.$message.error('数据同步失败，请重试！');
         }); 
	  },
	  
	  // 检查字段是否可排序
	  isSortableField(field) {
	      return this.sortableFields.includes(field);
	  },
	  
	  // 获取字段的排序图标
	  getSortIcon(field) {
	    const rule = this.sortRules.find(r => r.field === field);
	    if (!rule) return 'mdi-sort';
	    
	    return rule.sortDir === 'shengxu' ? 'mdi-sort-ascending' : 'mdi-sort-descending';
	  },
	  
	  // 点击表头切换排序
	  toggleHeaderSort(field) {
		  this.sortRules = [];
	      if (!this.isSortableField(field)) return;
	      
	      if (this.currentSortField === field) {
	        // 相同字段切换排序方向
	        this.currentSortOrder = this.currentSortOrder === 'shengxu' ? 'jiangxu' : 'shengxu';
	      } else {
	        // 新字段设置默认排序方向
	        this.currentSortField = field;
	        this.currentSortOrder = 'jiangxu';
	      }
	      this.sortRules.push({
	        field: this.currentSortField,
	        sortDir: this.currentSortOrder
	      });
	      this.search();
	    },
	/* 排序相关方法结束 */
	
	ywztchange(){
		console.log('业务状态改变=========',this.searchInfo.businessStatus)
		console.log('日期类型=========',this.dateQueryType)
		if(this.searchInfo.businessStatus === '已网签'){
			this.dateQueryType = 'netSign'
		}else{
			this.dateQueryType = 'record'
		}
	},
	
    switchQueryType(type) {
	  this.reset();//重置参数
      this.queryType = type;
	  this.searchInfo.bblx = type === 'comprehensive' ? '117' : '118';
      
      // 自动折叠字段选择区域
      if (type === 'comprehensive') {
        this.collapsed = {
          object: true,
          subject: true,
          business: true,
          summary: true
        };
      }
    },
	 // 新增序号计算方法
    getRowNumber(index) {
      return (this.currentPage - 1) * this.itemsPerPage + index + 1;
    },
	// 在methods中添加
	handlePageSizeChange(size) {
	  this.itemsPerPage = size;
	  this.currentPage = 1;
	  this.search();
	},
    
    async search() {
      this.tableLoading = true;
      // 构建请求参数
      const params = {
        kfqy: this.searchInfo.developer,
        xmmc: this.searchInfo.projectName,
        lzh: this.searchInfo.building,
		fwzl:this.searchInfo.fwzl,
        tempid: this.searchInfo.bblx,
        currentPage: this.currentPage,
        itemsPerPage: this.itemsPerPage,
        selectedFields: this.selectedFields.join(',') // 传递选中的字段
      };
      
      // 综合查询特有的参数
      if (this.queryType === 'comprehensive') {
        params.ywzt = this.searchInfo.businessStatus;
        params.ywlx = this.searchInfo.businessType;
		params.hdfqqd = this.searchInfo.hdfqqd;
        params.qxmc = this.searchInfo.qxmc;
		
		// 添加排序参数
		if (this.sortRules.length > 0) {
		  params.sortRules = this.sortRulesJson;
		}
        
        // 根据选择的日期类型设置参数
        if (this.dateQueryType === 'netSign') {
          params.wqkssj = this.searchInfo.startDate;
          params.wqjssj = this.searchInfo.endDate;
        } else {
          params.bakssj = this.searchInfo.startDate;
          params.bajssj = this.searchInfo.endDate;
        }
      }
      
      try {
		this.$http.post("/zhcxtj/getChcxtjData", params).then(resp => {
			console.log("分页返回数据", resp);
			this.tableData = resp.rows || [];
			this.totalItems = resp.total || 0;
			this.summaryData = resp.summaryData;
			this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
			// 关键日志：检查总条数和总页数计算
			console.log('后端返回总条数:', this.totalItems);
			console.log('每页显示条数:', this.itemsPerPage);
			console.log('计算得到总页数:', this.totalPages);
			
			this.totalPages = Math.max(1, this.totalPages);
		})
		// 自动折叠字段选择区域以腾出空间
		this.collapsed = {
		  object: true,
		  subject: true,
		  business: true,
		  summary: true
		};
		this.fileInfo= {};
		// 滚动到结果区域
        this.$nextTick(() => {
          const resultsSection = document.querySelector('.results-section');
          if (resultsSection) {
            resultsSection.scrollIntoView({ behavior: 'smooth' });
          }
        });
      } catch (error) {
        console.error('查询失败:', error);
        this.$message.error('查询失败，请重试');
      } finally {
        this.tableLoading = false;
      }
    },
	
	async searchxm() {
	  this.tableLoading = true;
	  // 构建请求参数
	  const params = {
	    kfqy: this.searchInfo.developer,
	    xmmc: this.searchInfo.projectName,
	    lzh: this.searchInfo.building,
		fwzl:this.searchInfo.fwzl,
	    tempid: this.searchInfo.bblx,
	    currentPage: this.currentPage,
	    itemsPerPage: this.itemsPerPage 
	  };
	   
	  try {
		this.$http.post("/zhcxtj/getXmcxtjData", params).then(resp => {
			console.log("分页返回数据", resp);
			this.tableData = resp.rows || [];
			this.totalItems = resp.total || 0;
			this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
			// 关键日志：检查总条数和总页数计算
			console.log('后端返回总条数:', this.totalItems);
			console.log('每页显示条数:', this.itemsPerPage);
			console.log('计算得到总页数:', this.totalPages);
			this.totalPages = Math.max(1, this.totalPages);
		})

		this.fileInfo= {};
		// 滚动到结果区域
	    this.$nextTick(() => {
	      const resultsSection = document.querySelector('.results-section');
	      if (resultsSection) {
	        resultsSection.scrollIntoView({ behavior: 'smooth' });
	      }
	    });
	  } catch (error) {
	    console.error('项目查询失败:', error);
	    this.$message.error('项目查询失败，请重试');
	  } finally {
	    this.tableLoading = false;
	  }
	},
    
    // 处理分页变化
    handlePageChange(page) {
      this.currentPage = page;
      if (this.queryType === 'comprehensive') {
        this.search();
      } else {
        this.searchxm();
      }
    },
    
    // 初始化导出流程
    async initiateExport() {
      this.exportInProgress = true;
      this.exportDialog = true;
      this.exportProgress = 0;
      this.exportStatus = '正在准备导出任务...';
      this.exportCompleted = false;
	  this.fileInfo= {};
      await this.$loading.show();
      // 构建导出参数
      const exportParams = {
        kfqy: this.searchInfo.developer,
        xmmc: this.searchInfo.projectName,
        lzh: this.searchInfo.building,
		fwzl:this.searchInfo.fwzl,
        tempid: this.searchInfo.bblx 
      };
	  // 综合查询特有的参数
	  if (this.queryType === 'comprehensive') {
	    exportParams.ywzt = this.searchInfo.businessStatus;
	    exportParams.ywlx = this.searchInfo.businessType;
		exportParams.hdfqqd = this.searchInfo.hdfqqd;
	    exportParams.qxmc = this.searchInfo.qxmc;
		exportParams.selectedFields = this.selectedFields.join(',');
		exportParams.dateType = this.dateQueryType;
		exportParams.queryType = this.queryType;
		
		// 添加排序参数
		if (this.sortRules.length > 0) {
		  exportParams.sortRules = this.sortRulesJson;
		}	
	    
	    // 根据选择的日期类型设置参数
	    if (this.dateQueryType === 'netSign') {
	      exportParams.wqkssj = this.searchInfo.startDate;
	      exportParams.wqjssj = this.searchInfo.endDate;
	    } else {
	      exportParams.bakssj = this.searchInfo.startDate;
	      exportParams.bajssj = this.searchInfo.endDate;
	    }
	  }
	  // 调用后端创建导出任务
	  const endpoint = this.queryType === 'comprehensive' ? "/zhcxtj/zhcxtjExportAsync" : "/zhcxtj/xmcxtjExportAsync";
      
      // 调用后端创建导出任务
	  this.$http.post(endpoint, exportParams).then(async resp => {
		  console.log("初始化导出流程返回数据", resp);
          this.exportTaskId = resp;
          this.exportStatus = '导出任务已创建，正在处理，请稍后...';
		  await this.$loading.hide();
          this.monitorExportProgress();
        }).catch(async error => {
          console.error('导出任务创建失败:', error);
          this.exportStatus = '导出任务创建失败: ' + error.message;
          this.exportInProgress = false;
        });
    },
    
    async monitorExportProgress() {
      // 清除可能存在的旧定时器
      if (this.exportPolling) {
        clearInterval(this.exportPolling);
        this.exportPolling = null;
      }
    
      const exportParams = {
        taskId: this.exportTaskId
      };
      this.exportPolling = setInterval(async () => {
        // 检查任务是否已完成/取消/无ID
        if (this.exportCompleted || !this.exportTaskId) {
          clearInterval(this.exportPolling);
          this.exportPolling = null;
          return;
        }
    
        try {
          const res = await http_no_response.post("/zhcxtj/zhcxtjExportProgress", exportParams);
          // 处理服务器返回的不同状态
          switch(res.data.data.status) {
            case 'COMPLETED':
              this.exportCompleted = true;
              this.fileInfo = { fileuuid: res.data.data.fileuuid };
			  this.exportProgress = res.data.data.percentage;
              this.exportStatus = '导出完成，文件已就绪...';
              break;
              
            case 'CANCELLED': // 新增取消状态处理
              this.exportStatus = '导出已取消';
              this.exportInProgress = false;
              break;
              
            case 'FAILED':
              this.exportStatus = `导出失败: ${res.data.data.message}`;
              this.exportInProgress = false;
              break;
              
            default: // PROCESSING 状态
              this.exportProgress = res.data.data.percentage;
              this.exportStatus = res.data.data.message;
          }
    
          // 完成或失败时清除轮询
          if (['COMPLETED', 'CANCELLED', 'FAILED'].includes(res.data.data.status)) {
            clearInterval(this.exportPolling);
            this.exportPolling = null;
          }
          
        } catch (error) {
          console.error('获取导出进度失败:', error);
          this.exportStatus = '获取导出进度失败';
          clearInterval(this.exportPolling);
          this.exportPolling = null;
          await this.$loading.hide();
        }
      }, 2000);
    },
    
    // 下载导出的文件
    downloadExportedFile() {
      if(this.fileInfo.fileuuid!=''&&this.fileInfo.fileuuid!=null&&this.fileInfo.fileuuid!=undefined){
      	this.$loading.show();
          http_no_response.get(`/export/downloadExcelAfterQuery?fileuuid=${this.fileInfo.fileuuid}&filename=${this.fileInfo.fileuuid}&tempid=${this.searchInfo.bblx}`,{responseType: 'arraybuffer'}).then(res=>{
              let blob =  new Blob([res.data],{ type: 'application/vnd.ms-excel;charset=utf-8;'})
              let objectUrl = URL.createObjectURL(blob);
              let aLink =  document.createElement('a');//新添加的  尝试
              let evt = document.createEvent("HTMLEvents");
              evt.initEvent("click",true,true);
              aLink.download = this.fileInfo.fileuuid;//新添加的  尝试
              aLink.href= objectUrl;
              aLink.click() 
      		  this.$loading.hide();
			  this.exportInProgress = false;
          })
      }else{
           this.$message.error('请先查询信息')
      }
    },
    
    // 取消导出
    cancelExport() {
      // 先停止进度轮询
      if (this.exportPolling) {
        clearInterval(this.exportPolling);
        this.exportPolling = null;
      }
      
      // 如果有任务ID才请求取消
      if (this.exportTaskId) {
        this.$http.post("/zhcxtj/cancelZhcxtjExport", { 
          taskId: this.exportTaskId 
        }).then(res => {
          // 统一处理取消后的状态
          this.handleExportCancellation('导出已取消');
        }).catch(error => {
          console.error('取消导出失败:', error);
          this.handleExportCancellation('取消导出失败');
        });
      } else {
        // 没有任务ID直接关闭
        this.handleExportCancellation('导出已取消');
      }
    },
	
	// 处理取消后的通用操作
	handleExportCancellation(message) {
	  this.exportStatus = message;
	  this.exportInProgress = false;
	  
	  // 延迟关闭对话框，让用户看到取消信息
	  setTimeout(() => {
	    this.exportDialog = false;
	    // 重置任务ID防止重复操作
	    this.exportTaskId = null;
	  }, 1500);
	},
    
    reset() {
      this.searchInfo = {
        developer: '',
        projectName: '',
        building: '',
		fwzl:'',
        businessStatus: '',
        businessType: '所有',
		hdfqqd:'所有',
        startDate: '',
        endDate: '',
        bblx: this.queryType === 'comprehensive' ? '117' : '118'
      };
      
      // 重置为默认选中常用字段
      if (this.queryType === 'comprehensive') {
        this.selectedFields = [
          'countyName', 'projectName', 'buildingNo', 'unitNo', 'location', 'structure', 
          'area', 'purpose', 'propertyType', 'layout', 'decoration', 'unitPrice',
          'sellerName', 'sellerId', 'buyerName', 'buyerId',
          'businessNo', 'businessType', 'contractNo', 'totalPrice', 'avgPrice', 
          'signDate', 'recordDate', 'recordNo','hdfqqd',
          'totalUnits', 'totalAreaAmount'
        ];
      }
	  
	  this.sortRules= [{ field: 'signDate', sortDir: 'jiangxu' }],
      
      this.tableData = [];
      this.currentPage = 1;
      this.itemsPerPage = 500;
      this.totalItems = 0;
      this.totalPages = 1;
	  
	  this.fileInfo = {};
      
      // 展开所有字段分组 - 仅综合查询需要
      if (this.queryType === 'comprehensive') {
        this.collapsed = {
          object: false,
          subject: false,
          business: false,
          summary: false
        };
      }
    },   
  }
}
</script>

<style>
:root {
  --primary-color: #2C60DB;
  --secondary-color: #f0f4ff;
  --card-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  --border-radius: 8px;
}

/* 分页容器：左右分布 */
.custom-pagination-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding: 12px 0;
  position: relative; /* 为下拉菜单提供定位基准 */
}

/* 分页按钮包装器：居中 */
.pagination-wrapper {
  flex: 1;
  display: flex;
  justify-content: center;
}

/* 下拉框包装器：靠右 */
.page-size-selector {
  flex-shrink: 0; /* 不收缩 */
  width: auto;
}

/* 针对当前下拉组件的样式隔离 */
.custom-page-size-select {
  /* 给父容器设置定位上下文 */
  position: relative; 
  /* 提升组件层级，避免被表格遮挡 */
  z-index: 1000; 

  /* 下拉菜单样式修正 */
  .v-menu {
    /* 强制绝对定位，相对于 .custom-page-size-select */
    position: absolute !important; 
    /* 菜单在下拉框正下方 */
    top: 100% !important; 
    left: 0 !important;
    /* 覆盖默认偏移，保证对齐 */
    transform: none !important; 
    /* 确保层级高于表格 */
    z-index: 1001; 
    /* 防溢出优化，超出父容器时自动调整 */
    overflow: visible !important; 
  }
}

/* 新增汇总行表格样式 */
.summary-row-table {
  background-color: #f0f4ff;
  font-weight: bold;
}

.summary-cell-table {
  text-align: center;
  padding: 12px 0;
  border-top: 2px solid #e0e0e0;
}

/* 表格标题行 */
.table-title-row {
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  padding: 16px 0;
  background: #f0f4ff;
  border-top: 1px solid #e0e0e0;
  border-bottom: 1px solid #e0e0e0;
}

/* 汇总信息行 */
.summary-row {
  display: flex;
  justify-content: center;
  padding: 12px 0;
  background: #f9f9f9;
  border-bottom: 1px solid #e0e0e0;
}

.summary-cell {
  margin: 0 20px;
  font-size: 15px;
  padding: 8px 16px;
  border-radius: 4px;
  background: #e8f4ff;
}

.summary-cell .summary-value {
  font-weight: bold;
  color: #2C60DB;
}


/* 自定义表格样式 */
.custom-data-table {
  width: 100%;
  border-collapse: collapse;
}


.custom-data-table th {
  background-color: #f5f7fa;
  font-weight: bold; /* 文字加粗 */
  padding: 10px 12px;
  text-align: left;
  border-bottom: 2px solid #e0e0e0;
  position: sticky;
  top: 0;
  z-index: 10;
  white-space: nowrap; /* 禁止文字折行 */
  min-width: 120px; /* 最小宽度，避免文字挤压 */
}

.custom-data-table th:nth-child(1) { min-width: 60px; } /* 序号列 */
.custom-data-table th:nth-child(2) { min-width: 100px; } /* 区县名称 */
/* 根据实际字段调整其他列宽度 */

.custom-data-table td {
  padding: 10px 12px;
  border-bottom: 1px solid #e0e0e0;
  white-space: nowrap;
}

.custom-data-table tr:nth-child(even) {
  background-color: #f9f9f9;
}

.custom-data-table tr:hover {
  background-color: #f0f4ff;
}

/* 表格容器高度优化 */
.table-container-wrapper {
  overflow: auto;
  flex: 1; /* 关键修改：占据剩余空间 */
  border: 1px solid #e0e0e0;
  border-radius: 4px;
}

.table-container {
  min-width: 100%;
  display: inline-block;
}

/* 分页控件样式 */
.pagination-controls {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  padding: 12px 0;
  flex-wrap: wrap;
}

/* 结果容器样式 */
.result-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.table-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Noto Sans SC', sans-serif;
  background-color: #f5f7fa;
  color: #333;
  line-height: 1.6;
}

/* 修复页面容器高度问题 */
.page-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* 改为最小高度 */
  padding: 16px;
  box-sizing: border-box;
  overflow-y: auto; /* 允许整个页面垂直滚动 */
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  flex-wrap: wrap;
}

.title {
  display: flex;
  align-items: center;
  
  .title-icon {
    background-color: #2C60DB;
    border-radius: 4px;
    padding: 8px;
    margin-right: 12px;
    
    img {
      height: 20px;
      width: 24px;
    }
  }
  
  .title-text {
    font-size: 1.25rem;
    font-weight: 600;
    color: #091E40;
  }
}


.query-type {
  display: flex;
  
  .type-btn {
    padding: 6px 12px;
    margin-left: 12px;
    cursor: pointer;
    border: 1px solid #ddd;
    border-radius: 4px;
    transition: all 0.3s ease;
    
    &.active {
      background: #2C60DB;
      color: #fff;
      border-color: #2C60DB;
      box-shadow: 0 2px 4px rgba(44, 96, 219, 0.3);
    }
    
    &:hover:not(.active) {
      background-color: #f0f4ff;
      border-color: #2C60DB;
      color: #2C60DB;
    }
  }
}

.title-container {
  display: flex;
  align-items: center;
}

.title-icon {
  background-color: var(--primary-color);
  border-radius: 4px;
  padding: 8px;
  margin-right: 12px;
}

.title-icon img {
  height: 24px;
  width: 24px;
}

.title-text {
  font-size: 1.25rem;
  font-weight: 600;
  color: #091E40;
}

.query-type-toggle {
  background: white;
  border-radius: 20px;
  padding: 4px;
  box-shadow: var(--card-shadow);
  display: flex;
  margin-left: 20px;
}

.query-type-btn {
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
}

.query-type-btn.active {
  background: var(--primary-color);
  color: white;
}

.query-section,
.fields-section {
  flex-shrink: 0;
}

/* 结果区域高度自适应 */
.results-section {
  flex: 1 1 auto; /* 关键修改：允许区域伸缩 */
  display: flex;
  flex-direction: column;
  overflow: hidden; /* 内部滚动由子元素控制 */
}

.section-title {
  font-size: 1rem;
  font-weight: 600;
  padding: 12px 16px;
  color: var(--primary-color);
  display: flex;
  align-items: center;
}

.date-query-type {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.date-radio-group {
  display: flex;
  gap: 20px;
  margin-left: 10px;
}

.date-radio {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.date-radio input {
  margin-right: 5px;
}

.fields-section {
  transition: all 0.3s ease;
}

.field-group {
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  padding: 12px;
  height: 100%;
  background: #f9f9f9;
}

.group-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  background: #f0f4ff;
  cursor: pointer;
}

.group-header h3 {
  margin: 0 0 0 8px;
  font-size: 0.95rem;
  font-weight: 500;
}

.group-header .v-icon {
  transition: transform 0.3s ease;
}

.group-header:hover {
  background: #e1e9ff;
}

.results-section {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* 结果容器高度调整 */
.result-container {
  display: flex;
  flex-direction: column;
  height: 100%; /* 确保高度填充 */
}

.table-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%; /* 确保高度填充 */
}

.html-content {
  min-height: 100%;
  overflow: auto;
  max-height: calc(100vh - 400px);
}

.scroll-controls {
  position: sticky;
  top: 0;
  background: white;
  padding: 8px 0;
  z-index: 10;
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.scroll-hint {
  font-size: 12px;
  color: #ff6d0b;
}

.scroll-bar {
  height: 10px;
  background: #f0f0f0;
  border-radius: 5px;
  margin-top: 5px;
  position: relative;
  cursor: pointer;
}

.scroll-bar-handle {
  height: 100%;
  background: var(--primary-color);
  border-radius: 5px;
  width: 30%;
  position: absolute;
  left: 0;
}

/* 空状态样式 */
.empty-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #9e9e9e;
  padding: 40px 0;
  height: 100%;
}

.empty-text {
  margin-top: 16px;
  font-size: 0.95rem;
}
.export-status {
  text-align: center;
  font-size: 14px;
  color: #555;
}
.action-buttons {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 15px;
}


.business-type-select {
  margin-top: 10px;
}

/* 新增按钮样式 */
.btn {
  padding: 6px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s;
}

.reset-btn {
  background-color: #f5f5f5;
  color: #333;
  &:hover {
    background-color: #eee;
  }
}

.query-btn {
  background-color: #2C60DB;
  color: #fff;
  &:hover {
    background-color: #1d4eb8;
  }
}

.export-btn {
  background-color: #4CAF50;
  color: #fff;
  &:hover {
    background-color: #45a049;
  }
}

/* 排序控制区域样式 */
.sort-section {
  margin-top: 16px;
}

.sort-controls {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
}

.sort-field-select {
  min-width: 140px;
  flex: 1;
}

.sort-order-group {
  flex: 0 0 auto;
  margin: 0;
}

.add-sort-btn {
  flex: 0 0 auto;
  height: 40px !important;
}

.current-sort-rules {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.sort-rule-item {
  display: flex;
  align-items: center;
}

/* 表头排序图标样式 */
.header-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sort-icon {
  cursor: pointer;
  margin-left: 4px;
  display: flex;
  align-items: center;
  transition: color 0.3s;
}

.sort-icon:hover {
  color: #2C60DB;
}

/* 数据同步按钮绿色样式 */
.green-btn {
	background-color: #4CAF50;
  /* background-color: #2C60DB; */
	color: white;
	padding: 8px 10px;
	margin-left: 12px;
	cursor: pointer;
	border: 1px solid #ddd;
	border-radius: 4px;
	transition: all 0.3s ease;
}



/* 移动端适配 */
@media (max-width: 960px) {
  .summary-row {
    flex-direction: column;
    align-items: center;
  }
  
  .summary-cell {
    margin: 5px 0;
  }
  
  .custom-data-table th,
  .custom-data-table td {
    padding: 8px 10px;
    font-size: 13px;
  }
  
  .custom-pagination-container {
      flex-direction: column;
      gap: 12px;
    }
	
    .page-size-selector {
       width: 100%;
       max-width: 240px;
     }
    
  /* 移动端调整表格容器高度 */
  .table-container-wrapper {
    max-height: 50vh;
  }
  
  /* 排序相关 */
  .sort-controls {
    flex-direction: column;
    align-items: stretch;
  }
  
  .sort-order-group {
    justify-content: center;
  }
  
  .add-sort-btn {
    align-self: center;
  }
}
</style>