<template>
    <div class="page">
        <div class="report-title">
            <div class="report-title-icon">
                <img src='../../assets/reportform.png' />
            </div>
            <div class="report-title-text">
                多维分析
            </div>
        </div>
        <div class="page-content">
            <div class="report-left">
               <div class="report-left-tab">
                   <div v-for="item in tablist" :key="item.text" class="report-left-tab-item" :class="{'active':active==item.text}" @click="change(item)">
                        <div v-if="active==item.text" class="active-box"></div>
                        <div class="report-left-tab-item-icon">
                            <v-icon >{{item.icon}}</v-icon>
                        </div>
                        <div  class="report-left-tab-item-text">{{item.text}}</div>
                   </div>
                
               </div>
               <div class="report-left-select">
                    <div class="report-left-select-title">
                        查询字段
                    </div>
                    <div class="report-left-select-content">
                        <div class="report-left-select-item" v-for="item in hang " :key='item'>
                            <div class="checkbox">
                                <v-checkbox v-model="checkbox" >
                                    <template v-slot:label>
                                        <div >{{item}}</div>
                                    </template>
                                </v-checkbox>
                            </div>
                        </div>
                    </div>
               </div>
            </div>
            <div class="report-right">
                <div class="report-right-search">
                    <v-card>
                        <v-card-text >
                            <v-row class="pa-0 ma-0">
                                <v-col v-for="item in hang" :key="item" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <v-text-field dense :label="item"></v-text-field>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    
                </div>
                <div class="report-right-result">
                    <v-card  class="pa-1 pb-3 pt-1">
                        <v-data-table
                        :headers="headers"
                        :items="desserts"
                        disable-pagination
                        hide-default-footer
                        ></v-data-table>
                    </v-card>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        name: 'cqdyqk',
        data() {
            return {
                hang:['行政区划','项目名称','小区','户型居室','建筑结构','户型结构','房屋朝向',],
                active:'维度',
               
                tablist:[{text:'维度',icon:'mdi-database-check-outline'},{text:'测度',icon:'mdi-file-search-outline'},{text:'展示方式',icon:'mdi-database-check-outline'},],
                headers: [
                 
                    { text: '房屋类型', value: 'calories' },
                    { text: '成交单价', value: 'fat' },
                    { text: '成交金额', value: 'carbs' },
                    { text: '评估金额', value: 'protein' },
                    { text: '建筑面积', value: 'iron' },
                ],
                desserts:[]
            };
        },
        watch: {},
        async created() {
            
        },
        methods: {
            change(item){
                this.active = item.text
            }
        }
    };
</script>


<style lang="scss" scoped>
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 0px;
	left: 0;
   
    height: 100%;
}
.report-title{
    height: 40px;
    width: 100%;
    box-shadow: 0 0 10px rgba(61, 77, 102, 0.1);
    font-size: 14px;
    font-weight: 500;
    display: flex;
    .report-title-icon{
        width: 70px;
        background-color: #2C60DB;
        height: 40px;
        display: flex;
       justify-content: center;
       align-items: center;
       img{
        height: 30px;
        width: 30px;
       }
    }
    .report-title-text{
        width: 100px;
        height: 40px;
        line-height: 40px;
        margin-left: 16px;
        color: #091E40;
        font-size: 14px;
        font-weight: bold;
    }
}
.page-content{
    box-sizing: border-box;
    height: 100%;
    width: 100%;
    overflow-y: hidden;
    overflow-x: hidden;
    display: flex;
    .report-left{
        height: 100%;
        width: 310px;
        box-sizing: border-box;
        border-right: 1px solid rgba(5, 5, 5, 0.06);
        display: flex;
        .report-left-tab{
            width: 70px;
            height: 100%;
            background-color: #15284C;
            padding-top: 20px;
            position: relative;
            .report-left-tab-item{
                width: 70px;
                height: 68px;
                margin-bottom: 20px;
                cursor: pointer;
                position: relative;
                .report-left-tab-item-icon{
                    height: 40px;
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    i{
                        color: rgba(255,255,255,0.7);
                    }
                }
                .report-left-tab-item-text{
                    height: 20px;
                    line-height: 20px;
                    text-align: center;
                    white-space: pre;
                    
                    color: rgba(255,255,255,0.7);
                    font-size: 12px;
                }
                .active-box{
                height: 68px;
                width: 2px;
                position: absolute;
                background-color: #FFFFFF;
                top:00px;
                left: 0px;
            }
            }
            .active{
                background-color: rgba(255,255,255,0.07);
                .report-left-tab-item-text{
                    color:#FFFFFF;
                }
                .report-left-tab-item-icon{
                    i{
                        color:#ffffff;
                    }
                }
            }
            .report-left-tab-item:hover{
                .report-left-tab-item-text{
                    color:#FFFFFF;
                }
                .report-left-tab-item-icon{
                    i{
                        color:#ffffff;
                    }
                }
            }
           
        }
        .report-left-select{
            padding-top: 20px;
            padding-left: 9px;
            padding-right: 9px;
            width: 240px;
            box-sizing: border-box;
            .report-left-select-title{
                height: 24px;
                line-height: 24px;
                padding-right: 4px;
                text-align: left;
                position: relative;
                font-size: 14px;
                font-weight: 700;
                color: #091e40;
                width: 100%;
                background-color: #e6e9ef;
                padding-left: 5px;
            }
            .report-left-select-item{
                height: 30px;
                width: 100%;
                display: flex;
            }
        }
    }
    .report-right{
        width:calc(100% - 310px) ;
        padding: 20px;
        box-sizing: border-box;
        .report-right-search{
            width: 100%;
        }
        .report-right-result{
            padding-top: 20px;
        }
    }
}

::v-deep .v-input--selection-controls__input{
    height: 16px !important;
    margin-right: 2px;
}
::v-deep .v-label{
    font-size: 14px;
}
</style>