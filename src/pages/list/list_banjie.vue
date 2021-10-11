<template>
    <div class='page_list'>
        
            <div class='top-box' ></div>
            <div class='search'  ref='search'>
                <div class="r">
                    <bit-input  class="search-input"  auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                </div>    
            </div>
           
            <div class='table-box' ref='resultRef'>
                <v-data-table
					class="bit-table-2"
					:headers="headers"
					:items="listDatatwo"
					item-key="uuid"
					:mobile-breakpoint="959"
                    :height="resultRefH-1"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
					:single-select="false"
					v-model="selected"
                    v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
                
                <template v-slot:item.select="{item}">
                    <template >
                        <v-btn  class="mb-1 ml-2 mt-1 " color="primary" @click='showzhuang(item)'>
                            幢列表
                            <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                        </v-btn>
                    </template>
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
</template>

<script>

export default {
    name:"list_banjie",
    data(){
        return{
              headers : [
				{ text: '项目名称', align: 'center', value: 'xmmc' },
                { text: '宗地名称', align: 'center', value: 'dkmc' },
				{ text: '宗地坐落', align: 'center', value: 'xmzl' },
				{ text: '幢操作', align: 'center nowrap', value: 'select', width: '25%', }
			],
        
            resultRefH:0,
            showtable:false,
            active:[],
             grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
               tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
            listDatatwo:[{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
           
            selected:[],

            ywdy:null,
            xmmc:'',
            listLoad:false,
           
        }
    },
    async mounted(){
     this.resultRefH =   this.$refs.resultRef.offsetHeight
    },
    methods:{
        async pullLoadingFn(){
			if(!this.listLoad){
				await document.activeElement.blur();
				//await this.$loading.show()
				this.listLoad = true;
				this.tablePageData.currPageNo++;
				
			}	
		},
    }
}
</script>

<style lang="scss" scoped>
.page_list{
    width: 100%;
	background: white;
	height: 100%;
	overflow: hidden;
  
        .table-box{
            width: 100%;
            height:calc(100% - 60px);
            overflow: hidden;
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
.top-box{
    height: 61px;
    width: 100%;
   
}
.search {
    z-index: 50;
    padding-top: 6px;
    position: fixed;
    background: white;
    top: 60px;
    left: 0px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
  
   
    .r {
        width: 80%;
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

.zhuang-box{
    display: flex;
    padding: 10px;
    flex-wrap: wrap;

}

</style>