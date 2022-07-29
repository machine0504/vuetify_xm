<template>
    <div class='hz-content'>
        <div class='hz-secondarya'>
            <v-card class='hz-card'>
                <div class='search'>
                    <v-text-field class='hz-input'></v-text-field>
                    <button class='primary-btn'>查询</button>
                    <button class='exit-btn'>重置</button>
                </div>
                <div class='table-box'></div>
                <v-data-table
                    :headers="headers"
                    :items="desserts"
                    style="margin-top:20px"
                    hide-default-footer
                    class="elevation-1"
                ></v-data-table>
            </v-card>
        </div>
        
    </div>
</template>

<script>
export default {
    name:'hztable',
    mounted(){
        this.$http.post('/bms/search/pageSearch',this.tablePageData).then(res=>{
           this.desserts = res.rows
        })
    },
    data(){
        return {
            headers: [{ text: '创建时间', align: 'center', value: 'cjsj' },
			{ text: '业务编号', align: 'center', value: 'ywbh' },
			{ text: '业务名称', align: 'center', value: 'sjywmc' },
			{ text: '坐落', align: 'center', value: 'zl' },
			{ text: '当前步骤', align: 'center', value: 'hdmc' },
			{ text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }],
            desserts:[],
            tablePageData: {
                currPageNo: 1, //当前页
                pageSize: 20, //每页显示多少
                pageTotal: 0, //总页数
                total: 0 //总数
            },
        }
    },
    methods:{
      
    },
}
</script>

<style lang="scss" scoped>
.hz-content{
    background: #252e4f;
    width: 100%;
    height: 100%;
    padding-right: 10px;
    
    box-sizing: border-box;
}
.hz-secondarya{
    
    width: 100%;
    height: 100%;
    background: #F0F0F0 ;
    border-radius: 10px 10px 0 0;
    box-sizing: border-box;
    padding: 20px;
}
.hz-card{
    width:100%;
    padding-top: 10px;
}
.search{
    height: 50px;
    width: 100%;
    padding-left: 40px;
    
}
.hz-input{
    height: 40px !important;
    width: 320px  !important;
    padding: 0px;
    margin: 0px;
    float: left;
    ::v-deep.v-input__control{
        height: 40px !important;
    }
    ::v-deep.v-text-field__details{
        display: none;
    }
    ::v-deep.v-input__slot{
        margin: 0px;
        height: 38px;
        border: 1px solid #CCCCCC;
        border-radius: 8px;
    }
    ::v-deep.v-input__slot::before{
        display: none;
    }
    ::v-deep.v-text-field__slot::after{
        display: none;
    }
    ::v-deep.v-text-field__slot{
        height: 38px;
        
    }
  
}
::v-deep.v-input input{
    max-height: 38px;
    padding-left: 20px;
}
.primary-btn{
   width: 70px;
   height: 38px;
   background: #3C79FA;
border-radius: 8px 8px 8px 8px;
font-size: 16px;
font-family: Microsoft YaHei-Regular, Microsoft YaHei;
font-weight: 400;
color: #FFFFFF;
margin-left: 20px;
}
.exit-btn{
    width: 70px;
    height: 38px;
    background: #06C170;
    border-radius: 8px 8px 8px 8px;
    font-size: 16px;
    font-family: Microsoft YaHei-Regular, Microsoft YaHei;
    font-weight: 400;
    color: #FFFFFF;
    margin-left: 20px;
}
</style>