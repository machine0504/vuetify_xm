<template>
    <v-container fluid>

        <v-row>
            <v-col cols="11">
                <v-text-field
                        v-model="search"
                        label="Search"
                        single-line
                        hide-details
                >
                    <template v-slot:append>
                        <v-btn color="info" @click="zdhb" style="display: block">查询</v-btn>
                    </template>
                </v-text-field>
            </v-col>
            <v-col cols="1">
                <v-btn color="info" @click="zdhb" class="ml-2">合并</v-btn>
            </v-col>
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
                        show-select
                ></v-data-table>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    import { zdList} from '../../../../apis/zd'

    export default {
        data() {
            return {
                search: '',
                selected: [],
                headers: [
                    {text: '业务编号', value: 'ywbh',align: 'center',},
                    {text: '宗地序号', value: 'zdxh',align: 'center',},
                    {text: '行政区划', value: 'qhxh',align: 'center',},
                    {text: '路街巷', value: 'ljx',align: 'center',},
                    {text: '东至', value: 'dz',align: 'center',},
                    {text: '坐落', value: 'zl',align: 'center',},
                    {text: '宗地面积(㎡)', value: 'zdmj',align: 'center',},
                    {text: '宗地用途', value: 'tdyt',align: 'center',}
                ],
                items: []
            }
        },
        methods:{
          zdhb(){
              console.log(this.selected)
              if(!this.selected.length || this.selected.length < 2 ){
                  this.$message.error('请选择要合并得宗地')
              }else{

                  this.$store.commit('CTTYw/zdhb/setOrigins',this.selected)
                  this.$router.replace('/ctt/zdhb/hb')
              }

          }
        },
        created() {
            //进入页面时发送请求
            this.items = zdList()
            //清空 origins
            this.$store.commit('CTTYw/zdhb/clearOrigins')
        }
    }
</script>


<style scope>
</style>
