<template>
    <v-container fluid>

        <v-row>
            <v-col cols="11">
                <v-text-field
                        v-model="searchxx"
                        label="输入业务编号可精确查询"
                        single-line
                        hide-details
                >
                    <template v-slot:append>
                        <v-btn color="info" @click="query" style="display: block">查询</v-btn>
                    </template>
                </v-text-field>
            </v-col>
            <!-- <v-col cols="1">
                <v-btn color="info" @click="zdhb" class="ml-2">合并</v-btn>
            </v-col> -->
        </v-row>
        <v-row>
            <v-col cols="12">
                <!-- table 显示           -->
                <v-data-table
                        v-model="selected"
                        :headers="headers"
                        :items="items"
                        :search="search"
                        item-key="ywbh"
                >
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
    </v-container>
</template>

<script>
    import { getZh1ByCjr, getZh1ByTj } from '../../../apis/ctt-zh'

    export default {
        data() {
            return {
                search: '',
				searchxx:'',
                selected: [],
                headers: [
                    {text: '业务编号', value: 'ywbh',align: 'center',},
                    {text: '幢序号', value: 'zxh',align: 'center',},
                    {text: '幢编码', value: 'zhbm',align: 'center',},
                    {text: '幢登记单元代码', value: 'zhdjdydm',align: 'center',},
                    {text: '楼号', value: 'lh',align: 'center',},
                    {text: '坐落', value: 'zl',align: 'center',},
					{text: '详细', value: 'actions', sortable: false },
                ],
                items: []
            }
        },
        methods:{
          zdhb(){
              console.log(this.selected)
          //     if(!this.selected.length || this.selected.length < 2 ){
          //         this.$message.error('请选择要合并得宗地')
          //     }else{

                  // this.$store.commit('CTTYw/zdhb/setOrigins',this.selected)
                  // this.$router.replace('/ctt/zdhb/hb')
              // }

          },
		  query(){
			  if(!this.searchxx){
				  getZh1ByCjr({}).then(resp => {
				  	this.items = resp
				  }).catch((err) => {
				  	this.$message.error(err);
				  });
			  }
			  getZh1ByTj({
				  "query": {
				      "ywbh":this.searchxx
				      }
			  }).then(data => {
				  console.log(data)
				  this.items = data
			  }).catch((err) => {
				  this.$message.error(err)
			  })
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
            //清空 origins
            // this.$store.commit('CTTYw/zdhb/clearOrigins')
        }
    }
</script>


<style scope>
</style>
