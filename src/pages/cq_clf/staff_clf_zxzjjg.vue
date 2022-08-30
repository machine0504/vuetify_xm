<template>
    <div style='height:100%;width:100%'>
        <div class='yewu-box'>
            <div class="search-div" ref="searchDiv">
            <div class="r">
                <bit-input class="search-input"   required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入产权人姓名"></bit-input>
                <bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入产权人身份证号码"></bit-input>
                <!-- <bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input> -->
                <bit-input class="search-input"   required v-model="searchData.jyywzmzshm" auto-grow label="所有权证号" placeholder="所有权证号"></bit-input>
                <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFnClick">
                    <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
                    搜索
                </v-btn>
            </div>
            </div>
            <div class="result-area" ref="resultRef">
                <v-data-table
                    class="bit-table-2"
                    ref="bitTable2Ref"
                    :headers="headers"
                    :items="listData"
                    hide-default-footer
                    fixed-header
                    disable-pagination
                    :height="resultRefH-1"
                    disable-filtering
                    disable-sort
                    >
                    <template v-slot:item.btns="{  item}">
                        <span style="width: 0 !important;"></span>
                        <v-btn @click="go(item)"    class="ml-1 l0"  color="primary" >
                            办理业务
                        </v-btn>
                    </template>
                    <!-- 未获取到或匹配到数据 -->
                    <template v-slot:no-data>
                        <bit-empty tip=""></bit-empty>
                    </template>
                    <template v-slot:no-results>
                        <bit-empty tip=""></bit-empty>
                    </template>
                </v-data-table>
            </div>
        </div>

   
	</div >
</template>

<script>
    import { formRules } from '@/common/validate-rules.js';
	export default {
		
        name:'staff_clf_zxzjjg',
		data(){
            return {
			versionType:window.baseConfig.versionType,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            searchData:{},
            pageData:{
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
			},
            listData:[],
            headers:[],
		    resultRefH:0,
			listLoad:false,
			
            datainfo:{},
            jianguan:false,
            jgyh:[],
            formRules
			
            }
		},
	
        async mounted(){
			
		   
            this.headerFn()
            this.$refs.resultRef.style.height = `calc(100% - ${70}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
            this.jgyh =  await this.$api.getDwListByDwlb({dwlb:'监管银行'})
			
        },
		computed: {

		},
		methods: {
            headerFn(){
                    this.headers = [
                        { text: '注销资金监管业务编号', align: 'center', sortable: false, class: 'bit-table-header', value: 'ywbh' },
                        { text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
                        { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
                        { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
                        { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
                    ]
            },
			searchFnClick(){
                    let validate = false
                    for(let i in this.searchData){
                        if(this.searchData[i]!=''&&this.searchData[i]!=undefined&&this.searchData[i]!=null){
                            validate = true
                        }
                    }
					if(!validate){
                        this.$message.error('请至少填写一个搜索条件')
                        return false
                    }
				    this.searchFn()
				
			},
			searchFn(){
                let url = '/bms/search/pageQueryCQClfzjjgZx';
                this.$http.post(url, { ...this.searchData,...this.pageData}).then(res=>{
                    this.listData = res.rows
                })
            },
		
		
            //创建资金监管业务
            async go(item){
                this.$bit.router.push('/detail_clf_zijin',{ywbh:item.ywbh,ywxh:item.hddyxh});
            },
        }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    padding: 10px 10px;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.info-box{
	overflow: hidden;
	overflow-y: scroll;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
}
.table-div::-webkit-scrollbar {
  display: none;
}

@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		.r {
			width: 100%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: nowrap;
			padding: 0 8px;
			margin-bottom: 10px;
			.search-input {
				flex: 2;
				margin-right: 20px;
			}
		}
	}
}
@media screen and (max-width: 959px) {
	.search-div {
		.r {
			text-align: right;
		}
	}
}
.tabBox{
	height: 100%;
	width: 100%;
	display: flex;
	
	justify-content:  space-evenly;
	flex-wrap:wrap;
	
}
.cqr{
	background: url('../../assets/cq/list/wtcnr.png');	
	background-size:100% 100%;
}
.dlr{
	background: url('../../assets/cq/list/wt_wcn.png');	
	background-size:100% 100%;
}

.box-size{
    cursor: pointer;
}
@media screen and (max-width: 819px) {
	.box-size{
	    width: 330px;
	    height: 120px;	
		margin: auto;
		position: relative;
		
    }
	.tabBox{
		height: 100%;
		width: 100%;
		display: inline-block;
		margin: auto;
	    
	}
	.first-title{
		position: absolute;
		top:12px;
		left: 22px;
		font-size: 20px;
		font-weight: bold;
		letter-spacing:1px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:42px;
		left: 22px;
		font-size: 12px;
		width: 144px;
		height: 26px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 400;
		color: #999999;
		line-height: 14px;
	}
	.button-content{
		width: 54px;
		height: 22px;
		background: #FF5C5C;
		border-radius: 20px;
		opacity: 1;
		position: absolute;
		top:80px;
		left: 22px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
		font-size: 12px;
	}
}
@media screen and (min-width: 820px) {
	.box-size{
	    width: 358px;
	    height: 131px;
		position: relative;
    }
	.first-title{
		position: absolute;
		top:25px;
		left: 27px;
		font-size: 14px;
		font-weight:600;
		letter-spacing:1px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:55px;
		left: 27px;
		font-size: 6px;
		width: 170px;
		height: 20px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 200;
		color: #999999;
		line-height: 12px;
	}
	.button-content{
		width: 46px;
		height: 16px;
		background: #FF5C5C;
		border-radius: 8.5px 8.5px 8.5px 8.5px;
		opacity: 1;
		position: absolute;
		top:96px;
		left: 27px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
		font-size: 6px;
	}
}
@media screen and (min-width: 1200px) {
	.box-size{
	    width: 525px;
	    height: 192px;	
    }
	.first-title{
		position: absolute;
		top:36px;
		left: 40px;
		font-size: 22px;
		font-weight:600;
		letter-spacing:1.5px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:80px;
		left: 40px;
		font-size: 10px;
		width: 250px;
		height: 30px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 250;
		color: #999999;
		line-height: 17.5px;
	}
	.button-content{
		width: 50px;
		height: 20px;
		background: #FF5C5C;
		border-radius: 12.5px 12.5px 12.5px 12.5px;
		opacity: 1;
		position: absolute;
		top:131px;
		left: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
		font-size: 10px;
	}
}

@media screen and (min-width: 1440px) {
	.box-size{
	    width: 630px;
	    height: 231px;	
    }
	.first-title{
		position: absolute;
		top:44px;
		left: 47px;
		font-size: 26px;
		font-weight:600;
		letter-spacing:2px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:96px;
		left: 47px;
		font-size: 14px;
		width: 300px;
		height: 48px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 400;
		color: #999999;
		line-height: 21px;
	}
	.button-content{
		width: 60px;
		height: 24px;
		background: #FF5C5C;
		border-radius: 15px 15px 15px 15px;
		opacity: 1;
		position: absolute;
		top:157px;
		left: 47px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
		font-size: 12px;
	}
}
@media screen and (min-width: 1700px) {
	.box-size{
	    width: 840px;
	    height: 308px;	
		position: relative;
    }
	.first-title{
		position: absolute;
		top:59px;
		left: 64px;
		font-size: 36px;
		font-weight:600;
		letter-spacing:2px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:129px;
		left: 64px;
		font-size: 16px;
		width: 400px;
		height: 48px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 400;
		color: #999999;
		line-height: 28px;
	}
	.button-content{
		width: 80px;
		height: 32px;
		background: #FF5C5C;
		border-radius: 20px 20px 20px 20px;
		opacity: 1;
		position: absolute;
		top:210px;
		left: 64px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
	}
}
.bottom-button{
    height: 60px;
    width: 100%;
    display: flex;
    position: fixed;
    bottom: 0px;
    left: 0px;
    justify-content: center;
    align-items: center;
    background: #fff;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
</style>
