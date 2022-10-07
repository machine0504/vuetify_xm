<template>
    <div>
        <v-card outlined v-for='f in datainfo.yd_f.zhlist[0].hlist' :key='f.hdjdydm' >
            <v-card-text class="pa-1 pb-3 pt-1"  >
                <v-row class="pa-0 ma-0"  >
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="不动产单元号" v-model="f.hdjdydm"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="坐落" v-model="f.zl"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="建筑结构" v-model="f.jzjg"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="规划用途" v-model="f.ghyt"></bit-input>
                    </v-col>
                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="房屋类型" v-model="f.fwlx"></bit-input>
                    </v-col> -->
                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="房屋结构" v-model="f.hxjg"></bit-input>
                    </v-col> -->
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="建筑面积" suffix="㎡" v-model="f.jzmj"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="套内建筑面积" suffix="㎡" v-model="f.tnjzmj"></bit-input>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </div>
</template>

<script>
export default {
    name:'house_info',
    props:{
        datainfo: {
			type: Object,
			default: () => {
				return {};
			}
		},
    },
}
</script>

<style>

</style>