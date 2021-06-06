<template>
    <div class='page-list'>
        <div class="container-div testflex" style="width: 100%;height: 100%;position: relative;overflow: hidden;">
        <div class='title-box'>
            <div class='button-back'> 
                <v-btn    color="primary"  v-if="$bit.deviceType == 'PC'" @click='routerback'>
							<v-icon size="20" style="width: 10px">mdi-arrow-left</v-icon>
							返回
				</v-btn>
                
            </div>
            银行网上交款限额</div>
        <div ref="resultDiv" :class="{'tableisphone':$bit.deviceType!=='PC'}" class="result-div mt-1 mt-md-3 mt-lg-3" v-pullLoading:[listLoad]="pullLoadingFn" :style="{width:$bit.deviceType=='PC'?'calc(100% + 17px)':'100%'}">
					<v-data-table
						class="bit-table"
						:headers="headers"
						:items="bankArr"
						item-key="uuid"
						:page="pageData.currPageNo"
						:items-per-page="this.bankArr.length"
						:mobile-breakpoint="959"
						hide-default-footer
						fixed-header
						:show-select="showSelect"
						:single-select="false"
						v-model="selected"
					>
                    </v-data-table>
				</div>
        </div>
    </div>
</template>

<script>
export default {
    name:'moneyBank',
    methods:{
         async pullLoadingFn() {
        if (this.$bit.deviceType == 'PC') {
            
        }else{

        }
        
    },
    routerback(){
        this.$router.back();
    }
    },
    data(){
        return {
            listLoad: false,
             headers: [
                    { text: '银行名称', align: 'center', sortable: false,width:'33.3%', class: 'bit-table-header', value: 'name' },
                    { text: '单次限额', align: 'center', sortable: false, width:'33.3%',class: 'bit-table-header', value: 'maxMoneyOnce' },
                    { text: '单日限额', align: 'center', sortable: false, width:'33.3%',class: 'bit-table-header', value: 'maxMoneyOnce' },
             ],
             pageData: {
				currPageNo: 1, //当前页
				pageSize: 30, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
		},
        showSelect: false,
        selected:[],
        bankArr:[{
                name:'中国工商银行',
                maxMoneyOnce:50000,
                maxMoneyDay:50000,
            },
            {
                name:'中国农业银行',
                maxMoneyOnce:50000,
                maxMoneyDay:100000,
            },{
                name:'中国银行',
                maxMoneyOnce:5000,
                maxMoneyDay:5000,
            },{
                name:'中国建设银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'交通银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'邮储银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'招商银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'光大银行',
                maxMoneyOnce:'待定',
                maxMoneyDay:'待定',
            },
            {
                name:'中信银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'华夏银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'浦发银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
           
            {
                name:'民生银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,

            },
            {
                name:'兴业银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'上海银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'平安银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'浙商银行网银',
                maxMoneyOnce:1000,
                maxMoneyDay:1000,
            },
             {
                name:'渤海银行',
                maxMoneyOnce:100000,
                maxMoneyDay:100000,
            },
             {
                name:'江苏银行',
                 maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'南京银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'长江商业银行',
                 maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'盐城农商银行',
                 maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'常熟农村商业银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'昆山农村商业银行',
                 maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'新韩银行',
                maxMoneyOnce:'不支持',
                maxMoneyDay:'不支持',
            },],
        }
    }
}
</script>

<style lang="scss" scoped>
.title-box{
    width: 100%;
    height: 51px;
    font-size: 22px;
    text-align: center;
    line-height: 51px;
    border-bottom: 1px solid #3e3e3e;
    letter-spacing: 1px;
    font-weight: bold;
    padding-left: 10px;
     padding-right: 10px;
    box-sizing: border-box;
    position: relative;
    .button-back{
        height: 50px;
        width: 100px;
        position: absolute;
        top: 0px;
        left: 30px;
        text-align: left;
    }
}
.page-list {
	width: 100%;
	background: white;
	height: 100%;
	overflow-y: hidden;
}
.father-notice{
	height: 22px;
	position: relative;
}
.testflex{
	display: flex;
	flex-direction:column;
}
.tip-div {
	padding: 0 16px;
	text-align: center;
	line-height: 20px;
	span {
		display: block;
	}
}
.result-div {
	width: 100%;
	overflow: hidden;
	overflow-y: scroll;
	
}
.tableisphone{
	overflow-y: scroll;
  flex:1;
}
.create-btn-div {
	position: fixed;
	right: 60px;
	bottom: 100px;
	z-index: 4;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
}
.create-btn {
	display: flex;
	justify-content: center;
	align-items: center;
	background-color: #1976d2;
	color: #fff;
	width: 50px;
	height: 50px;
	border-radius: 2px;
	overflow: hidden;
	opacity: 1;
	position: relative;
	cursor: pointer;
	margin-top: 1px;
	font-size: 15px;
}
.select-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	padding-right: 16px;
}
.list-item {
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	min-height: initial;
	line-height: 22px;
	padding: 10px;
	font-size: 16px;
}
.pagination{
	width: 100%;
	padding-top: 20px;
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
</style>