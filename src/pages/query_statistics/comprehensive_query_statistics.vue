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
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="4">
            <v-text-field 
              v-model="searchInfo.projectName" 
              dense 
              label="项目名称" 
              outlined
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="4">
            <v-text-field 
              v-model="searchInfo.building" 
              dense 
              label="楼幢" 
              outlined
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
          </v-row>
          
          
        </div>
		<!-- 操作按钮放在右下角 -->
		<div class="action-buttons">
		  <v-btn outlined @click="reset" class="mr-2">重置</v-btn>
		  <v-btn color="primary" @click="search" class="mr-2">查询</v-btn>
		  <v-btn color="primary" @click="exportExcel">导出</v-btn>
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
                <v-list-item v-for="item in objectInfoFields" :key="item.text">
                  <v-checkbox 
                    :label="item.text" 
                    :value="item.text" 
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
                <v-list-item v-for="item in subjectInfoFields" :key="item.text">
                  <v-checkbox 
                    :label="item.text" 
                    :value="item.text" 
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
                <v-list-item v-for="item in businessInfoFields" :key="item.text">
                  <v-checkbox 
                    :label="item.text" 
                    :value="item.text" 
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
                <v-list-item v-for="item in summaryInfoFields" :key="item.text">
                  <v-checkbox 
                    :label="item.text" 
                    :value="item.text" 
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

    <!-- 结果展示模块 -->
    <v-card class="results-section">
      <v-card-title class="section-title">
        <v-icon left>mdi-table</v-icon>查询结果
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text>
        <div class="result-container">
          <div v-if="showhtml" class="html-content">
            <div class="scroll-controls">
              <div class="scroll-hint">温馨提示：表格宽度超出屏幕，可使用下方滚动条左右查看！</div>
              <div class="scroll-bar" @click="scrollTable">
                <div class="scroll-bar-handle"></div>
              </div>
            </div>
            <div v-html="html"></div>
          </div>
          <div v-else class="empty-state">
            <v-icon large color="grey lighten-1">mdi-database-search</v-icon>
            <div class="empty-text">请设置查询条件并点击"查询"按钮获取数据</div>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
import { http_no_response } from '@/common/http'
import ProgressBar from '@/components/ExportProgress/ExportProgress.vue'
export default {
  name: 'reportforms',
  components: { ProgressBar },
  data() {
    const defaultSelectedFields = [
      '区县名称', '项目名称', '楼幢号', '单元号', '坐落', '建筑结构', 
      '建筑面积', '规划用途', '房屋性质', '户型', '装修水平', '拟售单价',
      '出卖人名称', '出卖人证件号码', '买受人名称', '买受人证件号码',
      '业务编号', '业务类型', '合同编号', '成交总价', '签约均价', 
      '网签时间', '备案时间', '备案证明号',
      '汇总清单套数', '面积及金额'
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
	  versionType:window.baseConfig.versionType,
	  xzqhdmArr:[],
      searchInfo: {
        developer: '',
        projectName: '',
        building: '',
        businessStatus: '',
        businessType: '所有',
        startDate: '',
        endDate: '',
        bblx: this.queryType === 'comprehensive' ? '117' : '118'
      },
      businessStatusOptions: [
        { label: '已网签', value: '已网签' },
        { label: '已备案', value: '已备案' }
      ],
      businessTypeOptions: ['所有', '期房买卖', '现房买卖', '存量房买卖'],
	  dateQueryType: 'record', // 'netSign'或'record'
		startDateMenu: false,
		endDateMenu: false,
		objectInfoFields: [
		  { text: '区县名称' }, { text: '街道号' }, { text: '项目名称' }, 
		  { text: '楼幢号' }, { text: '单元号' }, { text: '房号' }, 
		  { text: '总层数' }, { text: '所在楼层' }, { text: '坐落' }, 
		  { text: '建筑结构' }, { text: '建筑面积' }, { text: '规划用途' }, 
		  { text: '房屋性质' }, { text: '户型' }, { text: '装修水平' }, 
		  { text: '拟售单价' }, { text: '拟售总价' }
		],
		subjectInfoFields: [
		  { text: '出卖人名称' }, { text: '出卖人证件号码' }, { text: '出卖人联系方式' }, 
		  { text: '买受人名称' }, { text: '买受人证件号码' }, { text: '买受人联系方式' }, 
		  { text: '买受人户籍' }, { text: '买受人性质' }
		],
		businessInfoFields: [
		  { text: '业务编号' }, { text: '业务类型' }, { text: '合同编号' }, 
		  { text: '成交总价' }, { text: '签约均价' }, { text: '网签时间' }, 
		  { text: '备案时间' }, { text: '备案证明号' }, { text: '经办人' }, 
		  { text: '审核人' }, { text: '限制情况' }
		],
		summaryInfoFields: [
		  { text: '汇总清单套数' }, { text: '面积及金额' }
		],
		showhtml: false,
		html: '',
		fileInfo: {},
		progressBarVisible: false
    };
  },
  async created() {
  	if(this.versionType.indexOf('北海') != -1){
  		this.xzqhdmArr = this.$bit.returnQXArrFn('450500');
  	}
	this.searchInfo.bblx = '117';
  },
  methods: {
    switchQueryType(type) {
      this.queryType = type;
      this.searchInfo.bblx = type === 'comprehensive' ? '117' : '118';
      this.showhtml = false;
      this.html = '';
      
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
    
    search() {
      // 模拟查询请求
      this.$loading.show()
      this.progressBarVisible = true
      this.showhtml = false
      const url = '/export/preExcel';
      // 构建请求参数
      const params = {
        kfqy: this.searchInfo.developer,
        xmmc: this.searchInfo.projectName,
        lzh: this.searchInfo.building,
        tempid: this.searchInfo.bblx
      }
      
      // 综合查询特有的参数
      if (this.queryType === 'comprehensive') {
        params.ywzt = this.searchInfo.businessStatus
        params.ywlx = this.searchInfo.businessType
		params.qxmc = this.searchInfo.qxmc
        
        // 根据选择的日期类型设置参数
        if (this.dateQueryType === 'netSign') {
          params.wqkssj = this.searchInfo.startDate
          params.wqjssj = this.searchInfo.endDate
        } else {
          params.bakssj = this.searchInfo.startDate
          params.bajssj = this.searchInfo.endDate
        }
        
        // 添加选中字段
        params.selectedFields = this.selectedFields
      }
      
      http_no_response.post(url, params).then(res => {
        this.html = ''
        this.showhtml = true
        this.html = res.data.htmlStr
        this.fileInfo = { fileuuid: res.data.fileuuid }
        this.$loading.hide()
        this.progressBarVisible = false
        
        // 自动折叠字段选择区域以腾出空间
        this.collapsed = {
          object: true,
          subject: true,
          business: true,
          summary: true
        }
      }).catch(error => {
        console.error('查询失败:', error)
        this.$loading.hide()
        this.progressBarVisible = false
        this.showhtml = false
      })
    },
    
    exportExcel(){
        if(this.fileInfo.fileuuid!=''&&this.fileInfo.fileuuid!=null&&this.fileInfo.fileuuid!=undefined){
    		this.$loading.show();
            this.progressBarVisible = true;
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
                this.progressBarVisible = false;
            })
        }else{
             this.$message.error('请先查询信息')
        }
    },
    
    reset() {
      this.searchInfo = {
        developer: '',
        projectName: '',
        building: '',
        businessStatus: '',
        businessType: '所有',
        startDate: '',
        endDate: '',
        bblx: this.queryType === 'comprehensive' ? '117' : '118'
      }
      
      // 重置为默认选中常用字段
      if (this.queryType === 'comprehensive') {
        this.selectedFields = [
          '区县名称', '项目名称', '楼幢号', '单元号', '坐落', '建筑结构', 
          '建筑面积', '规划用途', '房屋性质', '户型', '装修水平', '拟售单价',
          '出卖人名称', '出卖人证件号码', '买受人名称', '买受人证件号码',
          '业务编号', '业务类型', '合同编号', '成交总价', '签约均价', 
          '网签时间', '备案时间', '备案证明号',
          '汇总清单套数', '面积及金额'
        ];
      }
      
      this.showhtml = false;
      this.html = '';
      this.fileInfo = {};
      
      // 展开所有字段分组
      this.collapsed = {
        object: false,
        subject: false,
        business: false,
        summary: false
      };
    },
    
    scrollTable() {
      // 在实际应用中，这里会实现表格滚动逻辑
      alert('在实际应用中，这里会控制表格的水平滚动');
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

.page-container {
  padding: 16px;
  height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: auto;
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
.fields-section, 
.results-section {
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);
  background: white;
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

.result-container {
  flex: 1;
  overflow: auto;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 8px;
  background: white;
  min-height: 300px;
  position: relative;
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

.action-buttons {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 15px;
}

.hidden {
  display: none;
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

/* 移动端适配 */
@media (max-width: 960px) {
  .fields-section .field-group {
    margin-bottom: 16px;
  }
  
  .header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .query-type-toggle {
    margin-top: 10px;
    margin-left: 0;
  }
}
</style>