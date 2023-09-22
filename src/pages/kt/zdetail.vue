<template>
    <div class="page-detail pa-3">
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