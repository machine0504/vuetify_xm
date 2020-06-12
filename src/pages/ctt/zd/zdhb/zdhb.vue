<template>
    <v-container fluid>
        <v-card>
            <!-- table 显示           -->
            <v-data-table
                    :headers="headers"
                    :items="items"
                    :search="search"
                    item-key="ywbh"
                    class="elevation-1"
                    hide-default-footer
            >
                <!--       合并结果实现插槽         -->
                <template v-slot:[targetColHeaderValue]="{item}">
                    <v-text-field
                            v-model="target[item.label.value]"
                            outlined
                            hide-details
                            :label="item.label.text"
                            class="mt-2 mb-2"
                    ></v-text-field>
                </template>


            </v-data-table>
            <v-btn class="align-center ma-2 info" @click="commit">确认</v-btn>
        </v-card>
    </v-container>
</template>

<script>
    export default {
        data() {
            return {
                search: '',
                //宗地合并后信息
                target: {},
                labels: [
                    {text: '业务编号', value: 'ywbh', align: 'center',type:'input'},
                    {text: '宗地序号', value: 'zdxh', align: 'center',type:'input'},
                    {text: '行政区划', value: 'qhxh', align: 'center',type:'input'},
                    {text: '路街巷', value: 'ljx', align: 'center',type:'input'},
                    {text: '东至', value: 'dz', align: 'center',type:'input'},
                    {text: '坐落', value: 'zl', align: 'center',type:'input'},
                    {text: '宗地面积(㎡)', value: 'zdmj', align: 'center',type:'input'},
                    {text: '宗地用途', value: 'tdyt', align: 'center',type:'input'}]
            }
        },
        computed: {
            zdData(){
               return  this.$store.state.CTTYw.zdhb.origins
            },
            items() {
                let origins = [...this.zdData,this.target]
                let itemList = []
               this.labels.forEach( (oneLabel) =>{
                   let oneItem = {
                       label: oneLabel
                   }
                   origins.forEach( (oneOrigin,index) =>{
                       oneItem[ index] = oneOrigin[oneLabel.value]
                   })
                   itemList.push(oneItem)
               })
                // console.log('items',itemList)
                return itemList
            },
            headers() {
                let i = 0, headers = [];
                for (; i < this.zdData.length; i++) {
                    let headObj = {
                        text: '宗地-' + (i + 1),
                        value:this.getHeaderValueByIndex(i),
                        align: 'center'
                    }
                    headers.push(headObj);
                }
                headers.push({
                    text: '合并结果',
                    value: this.getHeaderValueByIndex(i),
                    align: 'center'
                })
                // console.log('headers',headers)
                return headers
            },
            targetColHeaderValue(){
                return 'item.' + this.getHeaderValueByIndex(this.zdData.length)
            },


        },
        created() {
            this.$store.commit('CTTYw/zdhb/clearTarget')
            //根据选择生成合并结果
            this.target = this.zdData[0]
        },
        methods: {
            commit(){
                //提交时 将最终得合并宗地信息 target同步到 vuex 中
                this.$store.commit('CTTYw/zdhb/setTarget',this.target)
                //页面跳转
                this.$router.replace('/ctt/zdhb/xx')

            },
            getHeaderValueByIndex(index){
                return '' + index;
            }
        }
    }
</script>


<style scope>
</style>
