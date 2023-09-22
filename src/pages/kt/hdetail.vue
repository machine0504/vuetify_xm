<template>
    <div class="page-detail pa-3">
        <template>
            <!-- <div>
                <v-alert color="blue" border="left" elevation="2" colored-border dense icon="mdi-message-text">
                    <strong>提示：保存第一个房屋后，可批量生成房屋。修改或删除房屋信息，需要点击保存，将改动信息保存到系统。</strong>
                </v-alert>
            </div> -->
        </template>
        <template>
            <div class="bit-title">
                <bit-title title="业务信息"></bit-title>
            </div>
            <div>
                <v-card >
                    <v-card-text class="py-0">
                        <v-row>
                            <v-col cols="12" sm="12" md="6" lg="4">
                                <bit-input label="业务编号"  disabled></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </div>
            <div class="bit-title">
                <bit-title title="户信息"></bit-title>
            </div>
            <div v-if="ziyuanLoadSt != 'success' ">
                <v-card min-height="250px">
                    <v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
                </v-card>
            </div>
            <div v-if="ziyuanLoadSt == 'success'" class="seller-content">
                <div class="seller-div mb-3">
                    <v-form ref="form" v-model="valid">
                        <v-expansion-panels :value="0" focusable>
                            <v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="" class="mb-5 blue lighten-5">
                            <v-expansion-panel-header>
                                <v-row dense float class="float-right">
                                <v-col cols="12" class="">
                                    <div class="d-inline-flex align-center" style="height: 28px;">{{'序号' + (i+1)}}</div>
                                    <!-- 复制户 -->
                                    <v-btn v-if="is_btn_add" float small right max-width="50" class="mr-2 blue lighten-1 float-right" rounded dark @click.stop="copyHu(bussinfo)">新增</v-btn>
                                    <!-- 户新建时，户序号存在的显示批量生成按钮 -->
                                    <v-btn v-if="is_btn_add && bussinfo.hxh" top float small right max-width="50" class="mr-2 blue lighten-1 float-right" rounded dark @click.stop="openQuick(bussinfo)">批量</v-btn>
                                    <!-- 户新建时，至少保留一个户 -->
                                    <v-btn v-if="is_btn_add && bussinfoItems.length > 1" float small right max-width="50" class="mr-2 red lighten-1 float-right" rounded dark @click.stop="delItem(i)">删除</v-btn>
                                </v-col>
                                <span>{{bussinfo.zl}}</span>
                                <span class="hspan">{{bussinfo.jzmj+"㎡"}}</span>
                                <span class="hspan">{{bussinfo.ghyt}}</span>
                                </v-row>
                            </v-expansion-panel-header>
                            <v-expansion-panel-content>
                                <bit-res-h :h="bussinfo" class_in="pa-0 px-2" :ifEdit="is_btn_add" :isFristSave="isFristSave" :zxhItems="zh1"></bit-res-h>
                            </v-expansion-panel-content>
                            </v-expansion-panel>
                        </v-expansion-panels>
                    </v-form>
                </div>
            </div>
        </template>
    </div>
    
   
</template>

<script>
export default {
    data: () => ({
        ziyuanLoadSt:'success',
        bussinfoItems:[{},{}],
        bussinfo:{},
        is_btn_add:true,
        zh1: [],
        yw_obj:{},
        valid:null
    }),
    methods:{
        copyHu(){},
        openQuick(){},
        delItem(){}
    }
}
</script>