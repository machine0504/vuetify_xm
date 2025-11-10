<template>
    <v-app  style="margin-top: 50px;">
 
  
      <!-- 主要内容区域 -->
      <v-main class="pa-4">
        <v-container fluid>
          <!-- 搜索区域 -->
          <v-card class="mb-6" elevation="2">
            <v-card-text>
              <v-row align="center">
                <v-col cols="12" md="8">
                  <v-text-field
                    v-model="searchQuery"
                    label="搜索单位名称或证件号码"
                    prepend-inner-icon="mdi-magnify"
                    clearable
                    @keyup.enter="searchUnits"
                    transition="fade-transition"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4" class="mt-2 md:mt-0">
                  <v-btn 
                    color="primary" 
                    @click="searchUnits"
                    left-icon="mdi-magnify"
                    class="mr-2"
                  >
                    搜索
                  </v-btn>
                  <v-btn 
                    color="secondary" 
                    @click="resetSearch"
                    left-icon="mdi-refresh"
                  >
                    重置
                  </v-btn>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
  
          <!-- 表格区域 -->
          <v-card elevation="2">
            <v-card-title class="py-4">
              单位信息列表
              <v-spacer></v-spacer>
              <v-chip 
                :color="filteredUnits.length > 0 ? 'success' : 'info'" 
                dark
              >
                共 {{ filteredUnits.length }} 条记录
              </v-chip>
            </v-card-title>
            
            <v-card-text>
              <v-data-table
                :items="filteredUnits"
                :headers="headers"
                :loading="loading"
                class="elevation-1"
                item-key="id"
              >
                <!-- 操作列 -->
                <template v-slot:item.actions="{ item }">
                  <v-btn
                    icon
                    small
                    color="primary"
                    @click="handleEdit(item)"
                    title="变更"
                  >
                    <v-icon small>mdi-pencil</v-icon>
                  </v-btn>
                  <v-btn
                    icon
                    small
                    color="secondary"
                    @click="handleMerge(item)"
                    title="合并"
                  >
                    <v-icon small>mdi-merge</v-icon>
                  </v-btn>
                </template>
  
                <!-- 无数据提示 -->
                <template v-slot:no-data>
                  <v-alert :value="true" color="info" icon="mdi-info">
                    没有找到匹配的单位信息，请尝试其他搜索条件
                  </v-alert>
                </template>
  
                <!-- 加载状态 -->
                <template v-slot:loading>
                  <v-row justify="center" align="center" class="py-12">
                    <v-progress-circular indeterminate color="primary"></v-progress-circular>
                    <span class="ml-4">加载中...</span>
                  </v-row>
                </template>
              </v-data-table>
            </v-card-text>
  
            <!-- 底部操作区 -->
            <v-card-actions class="justify-start pa-4">
              <v-btn
                color="primary"
                @click="handleCreate"
                left-icon="mdi-plus-circle"
                elevation="2"
              >
                单位新建
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-container>
      </v-main>
  
   
  
      <!-- 变更单位对话框 -->
      <v-dialog v-model="editDialog" max-width="600px">
        <v-card>
          <v-card-title>
            <span>变更单位信息</span>
          </v-card-title>
          <v-card-text>
            <v-form>
              <v-text-field v-model="editedItem.name" label="单位名称"></v-text-field>
              <v-text-field v-model="editedItem.idNumber" label="单位证件号码"></v-text-field>
              <v-select 
                v-model="editedItem.category" 
                label="单位类别"
                :items="unitCategories"
              ></v-select>
              <v-text-field v-model="editedItem.legalRep" label="法定代表人姓名"></v-text-field>
              <v-text-field v-model="editedItem.admin" label="管理员姓名"></v-text-field>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-btn @click="editDialog = false">取消</v-btn>
            <v-btn color="primary" @click="saveEdit">保存</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
  
      <!-- 合并单位对话框 -->
      <v-dialog v-model="mergeDialog" max-width="600px">
        <v-card>
          <v-card-title>
            <span>合并单位</span>
          </v-card-title>
          <v-card-text>
            <p class="mb-4">将 "{{ currentItem?.name }}" 与其他单位合并</p>
            <v-select
              v-model="mergeTarget"
              label="选择合并目标单位"
              :items="otherUnits"
              item-text="name"
              item-value="id"
            ></v-select>
          </v-card-text>
          <v-card-actions>
            <v-btn @click="mergeDialog = false">取消</v-btn>
            <v-btn color="primary" @click="confirmMerge">确认合并</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-app>
  </template>
  
  <script>
  export default {
    data() {
      return {
        // 搜索相关
        searchQuery: '',
        loading: false,
        
        // 表格数据
        headers: [
          { text: '单位名称', value: 'name', sortable: true },
          { text: '单位证件号码', value: 'idNumber', sortable: true },
          { text: '单位类别', value: 'category', sortable: true },
          { text: '法定代表人姓名', value: 'legalRep', sortable: true },
          { text: '管理员姓名', value: 'admin', sortable: true },
          { text: '操作', value: 'actions', sortable: false }
        ],
        
        // 单位数据
        units: [],
        unitCategories: ['企业', '事业单位', '政府机关', '社会组织', '其他'],
        
        // 对话框相关
        editDialog: false,
        mergeDialog: false,
        editedItem: {},
        currentItem: null,
        mergeTarget: null
      };
    },
    
    computed: {
      // 过滤后的单位列表
      filteredUnits() {
        if (!this.searchQuery) {
          return this.units;
        }
        
        const query = this.searchQuery.toLowerCase();
        return this.units.filter(unit => 
          unit.name.toLowerCase().includes(query) || 
          unit.idNumber.toLowerCase().includes(query)
        );
      },
      
      // 其他单位（用于合并选择）
      otherUnits() {
        if (!this.currentItem) return [];
        return this.units.filter(unit => unit.id !== this.currentItem.id);
      }
    },
    
    created() {
      // 初始化数据
      this.loadUnits();
    },
    
    methods: {
      // 加载单位数据
      loadUnits() {
        this.loading = true;
        
        // 模拟API请求
        setTimeout(() => {
          this.units = [
            {
              id: 1,
              name: '北京科技创新有限公司',
              idNumber: '91110101MA001AAAAA',
              category: '企业',
              legalRep: '张三',
              admin: '李四'
            },
            {
              id: 2,
              name: '上海文化发展中心',
              idNumber: '91310101MA002BBBBB',
              category: '事业单位',
              legalRep: '王五',
              admin: '赵六'
            },
            {
              id: 3,
              name: '广州市政管理局',
              idNumber: '114401000074825678',
              category: '政府机关',
              legalRep: '钱七',
              admin: '孙八'
            },
            {
              id: 4,
              name: '深圳教育基金会',
              idNumber: '53440300MJY1234567',
              category: '社会组织',
              legalRep: '周九',
              admin: '吴十'
            },
            {
              id: 5,
              name: '杭州信息技术有限公司',
              idNumber: '91330101MA005CCCCC',
              category: '企业',
              legalRep: '郑一',
              admin: '王二'
            }
          ];
          this.loading = false;
        }, 800);
      },
      
      // 搜索单位
      searchUnits() {
        this.loading = true;
        // 模拟搜索请求延迟
        setTimeout(() => {
          this.loading = false;
        }, 500);
      },
      
      // 重置搜索
      resetSearch() {
        this.searchQuery = '';
      },
      
      // 处理编辑
      handleEdit(item) {
        this.currentItem = { ...item };
        this.editedItem = { ...item };
        this.editDialog = true;
      },
      
      // 保存编辑
      saveEdit() {
        const index = this.units.findIndex(u => u.id === this.editedItem.id);
        if (index !== -1) {
          this.units.splice(index, 1, { ...this.editedItem });
          this.$toast.success('单位信息已更新');
        }
        this.editDialog = false;
      },
      
      // 处理合并
      handleMerge(item) {
        this.currentItem = { ...item };
        this.mergeTarget = null;
        this.mergeDialog = true;
      },
      
      // 确认合并
      confirmMerge() {
        if (!this.mergeTarget) {
          this.$toast.error('请选择合并目标单位');
          return;
        }
        
        // 模拟合并操作
        this.loading = true;
        setTimeout(() => {
          const targetUnit = this.units.find(u => u.id === this.mergeTarget);
          this.units = this.units.filter(u => 
            u.id !== this.currentItem.id && u.id !== this.mergeTarget
          );
          
          // 合并后的单位信息（简单处理）
          const mergedUnit = {
            ...targetUnit,
            name: `${targetUnit.name}（合并${this.currentItem.name}）`
          };
          
          this.units.push(mergedUnit);
          this.mergeDialog = false;
          this.$toast.success(`已将 ${this.currentItem.name} 合并至 ${targetUnit.name}`);
          this.loading = false;
        }, 800);
      },
      
      // 处理新建
      handleCreate() {
        // 创建新单位的逻辑
        const newId = Math.max(...this.units.map(u => u.id), 0) + 1;
        const newUnit = {
          id: newId,
          name: '新单位',
          idNumber: '',
          category: '',
          legalRep: '',
          admin: ''
        };
        
        this.units.push(newUnit);
        this.handleEdit(newUnit); // 直接进入编辑状态
        this.$toast.info('请填写新单位信息');
      }
    }
  };
  </script>
  
  <style scoped>
  /* 自定义样式 */
  ::v-deep .v-data-table-header th {
    font-weight: 600;
  }
  
  ::v-deep .v-data-table tbody tr:hover {
    background-color: rgba(220, 231, 255, 0.5);
    transition: background-color 0.2s;
  }
  
  .v-btn {
    transition: all 0.2s ease;
  }
  </style>