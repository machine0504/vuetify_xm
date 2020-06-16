<template>
    <v-container fluid>

        <v-row class="rowHeight">
			<v-col cols="12" sm="3" md='4' class="colHeight">
				  <v-autocomplete
					v-model="xialakuang"
					:items="xlItems"
					dense
					label="请选择"
					solo
				  ></v-autocomplete>
			</v-col>
			<v-col cols="8" sm="3" md='4' class="colHeight">
				<v-text-field
					outlined
					v-model="searchxx"
					:placeholder="placeholder"
					dense
				  ></v-text-field>
			</v-col>
			<v-col cols="4" sm="3" md='4' class="colHeight">
				<v-btn color="info" @click="query" dense>查询</v-btn>
			</v-col>
        </v-row>
        <v-row class="hidden-xs-only">
            <v-col cols="12">
                <!-- table 显示           -->
                <v-data-table
					:headers="headers"
					:items="items"
					item-key="ywbh + 'only'"
					class="light-blue lighten-3"
                >
				<template v-slot:item.issfyx="{ item }">
					<v-col>{{item.issfyx == 0?'无效':'有效'}}</v-col>
				</template>
				<template v-slot:item.actions="{ item }">
				  <v-icon
				    class="mr-2"
					color="blue darken-1"
				    @click="goToZhxx(item)"
				  >
				    mdi-pencil
				  </v-icon>
				</template>
				</v-data-table>
            </v-col>
        </v-row>
		
		<!-- card 显示           -->
		<v-container class="hidden-sm-and-up cardHeight" fluid>
			<v-data-iterator :items="items">
				<template v-slot:default="props">
					<v-row>
						<v-col v-for="item in props.items" :key="item.name" cols="12" sm="6" md="4" lg="3">
							<v-card class="text-center">
								<v-list dense class="light-blue lighten-3">
									<v-list-item v-for="(key, index) in headers" :key="index">
										<v-list-item-content v-if="'actions'!=key.value">{{ key.text }}:
										</v-list-item-content>
										<v-list-item-content v-if="'issfyx'==key.value" class="align-end">
											{{item[key.value.toLowerCase()]== 0?'无效':'有效'}}
										</v-list-item-content>
										<v-list-item-content v-else class="align-end">{{
											item[key.value.toLowerCase()] }}
										</v-list-item-content>
									</v-list-item>
									<v-list-item-action>
										<v-btn class="btnRightInner" color="info" small @click="goToZhxx(item)">详情</v-btn>
									</v-list-item-action>
								</v-list>
							</v-card>
						</v-col>
					</v-row>
				</template>
			</v-data-iterator>
		</v-container>
    </v-container>
</template>

<script>
    import { getZh1ByCjr, getZh1ByTj } from '../../../apis/ctt-zh'

    export default {
        data() {
            return {
				searchxx:'',
                headers: [
                    {text: '业务编号', value: 'ywbh',align: 'center', sortable: false },
                    {text: '幢序号', value: 'zxh',align: 'center', sortable: false },
                    // {text: '幢编码', value: 'zhbm',align: 'center',},
                    {text: '幢登记单元代码', value: 'zhdjdydm',align: 'center', sortable: false },
                    {text: '楼号', value: 'lh',align: 'center', sortable: false },
                    {text: '坐落', value: 'zl',align: 'center', sortable: false },
					{text: '是否有效', value: 'issfyx',align: 'center', sortable: false },
					{text: '详细', value: 'actions',align: 'center', sortable: false },
                ],
                items: [],
				xlItems: [
					{
						text : '业务编号',
						value: 'ywbh'
					},
					{
						text : '幢序号',
						value: 'zxh'
					},
					{
						text : '幢登记单元代码',
						value: 'zhdjdydm'
					},
					{
						text : '坐落',
						value: 'zl'
					}
				],
				xialakuang:'',
				placeholder:'根据下拉框输入查询'
            }
        },
        methods:{
		  query(){
			  if(this.searchxx){
				  if(this.xialakuang){
					  let pData = {"query": {}}
					  if(this.xialakuang === 'zxh'){
						  pData.query.zxh = this.searchxx
					  }else if(this.xialakuang === 'zhdjdydm'){
						  pData.query.zhdjdydm = this.searchxx
					  }else if(this.xialakuang === 'zl'){
						  pData.query.zl = this.searchxx
					  }else{
						  pData.query.ywbh = this.searchxx
					  }
					  getZh1ByTj(pData).then(data => {
						  console.log(data)
						  this.items = data
					  }).catch((err) => {
						  this.$message.error(err)
					  })
				  }else{
					  this.$message.error('请选择下拉框内容');
				  }
			  }else{
				  getZh1ByCjr({}).then(resp => {
				  	this.items = resp
				  }).catch((err) => {
				  	this.$message.error(err);
				  });
			  }
		  },
		  goToZhxx (item) {
			this.$store.commit('CTTYw/zh/setZh',item)
			this.$router.push('/ctt/zh/zhxx')
		  },
        },
        created() {
            //进入页面时发送请求
			getZh1ByCjr({}).then(resp => {
				this.items = resp
			}).catch((err) => {
				this.$message.error(err);
			});
        }
    }
</script>


<style scope>
	.rowHeight{
		height: 70px
	}
	.colHeight{
		height: 60px
	}
	.cardHeight{
		margin-top: 36px;
	}
</style>
