<template>
    <div class="page-list px-4 py-3">
        <div class="search-div" ref="searchDiv">
            <div class="r">
                <!-- 面对面 -->
                <template>
                    <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称"
                        placeholder="请输入全称"></bit-input>
                    <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码"
                        placeholder="请输入证件号码"></bit-input>
                </template>
                <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
                    <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                    搜索
                </v-btn>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    name: "search",
    data() {
        return {
            searchData: {
                grqch: "",
                zjhm: ""
            },
            pageData: {
                currPageNo: 1, //当前页
                pageSize: 20, //每页显示多少
                pageTotal: 0, //总页数
                total: 0, //总数
            },
            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
            ywdy: null
        }
    },
    created() {
        this.getYwdyFn();
    },
    methods: {
        async getYwdyFn() {
            await this.$api.getYwdy({
                ywmcxh: '15991'
            }).then(async (res) => {
                this.ywdy = res;
            })
        },
        async searchFn() {
            console.log(this.searchData);
            if (!this.searchData.grqch || !this.searchData.zjhm) {
                await this.$message.warning("请输入要查询的全称和证件号码!");
                return false;
            }
            let url = "/v2/business/bdc/house/list";
            this.searchData.ywxlxh = 92276
            await this.$http
                .post(
                    url, {
                    ...this.searchData,
                    ywxh: '15991',
                    ...this.pageData,
                    houseType: "存量房",
                    ...{
                        dqdwlb: this.grInfo.dqdwlb,
                        llywmc: this.ywdy.hddy.llywmc
                    },
                }
                )
                .then(async (res) => {
                    if (res && res.length > 0) {
                        this.$confirm('查询到房屋信息，是否立即申请？', [{
                            text: '否',
                            onPress: () => {
                                this.$router.back()
                            }
                        }, {
                            text: '是',
                            onPress: () => {
                                this.$router.push(`/file_search_apply?ywdyxh=${this.$route.query.lhrxh}`)
                            }
                        }])
                    }else{
                        this.$confirm('暂未查询到房屋信息！',[{
                            text:'知道了',
                            onPress:()=>{
                                this.$router.back()
                            }
                        }])
                    }
                });
        }
    }
}
</script>
<style lang="scss" scoped>
.page-list {
    width: 100%;
    height: 100%;
    overflow: hidden;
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