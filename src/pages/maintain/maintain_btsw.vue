<template>
    <v-container class="list" fluid style="padding:0px;position: absolute;top:20px;width:100%;">
		<v-row
			align="center"
			justify="center"
		>
			<v-btn-toggle
			v-model="radioRow"
			mandatory
			rounded
			color="primary"
			@change="changeRadio"
			>
			<v-btn elevation="3" value="yhmk">
				用户模块
			</v-btn>
			<v-btn elevation="3" value="rk">
				入口
			</v-btn>
			<v-btn elevation="3" value="kj">
				空间
			</v-btn>
			<v-btn elevation="3" value="yfwq">
				云服务器地址
			</v-btn>
			<v-btn elevation="3" value="sc">
				输出
			</v-btn>
			</v-btn-toggle>
		</v-row>

		<template v-if="radioRow == 'yhmk'">
			<v-card flat class="pa-2 result-div mt-4 mt-md-8 mt-lg-10" style="padding:0px;margin-top: 10px !important;">

				<v-data-table
					class="bit-table"
					:headers="headers_yhmk"
					:items="yhmk"
					:mobile-breakpoint="959"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
				>
					<template v-slot:item.valueA="{ item }">
						<template>
                            <v-text-field
                                v-model="item.xzqh"
                                label="输入行政区划"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                                
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueB="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwmc"
                                label="输入用户单位名称"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueC="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwzjhm"
                                label="输入用户单位证件号"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueD="{ item }">
						<template>
                            <v-text-field
                                v-model="item.mkmc"
                                label="输入模块名称"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueE="{ item }">
						<template>
                            <v-text-field
                                v-model="item.sm"
                                label="输入说明"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

			    <template v-slot:item.btns="{ item }">
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="save(item)">
                             保存
							</v-btn>
							<v-btn class="ml-1 l0" color="error" @click="Delete(item)">
                             删除
							</v-btn>
						</template>
					</template>

					<!-- 未获取到或匹配到数据 start -->
					<template v-slot:no-data>
						<bit-empty tip="未获取到数据"></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip="未匹配到数据"></bit-empty>
					</template>
					<!-- 未获取到或匹配到数据 end -->
				</v-data-table>

                <!-- <div class="text-center pt-2">
                    <v-pagination class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10" style="justify-content: flex-end;" v-model="page" :length="pageCount"></v-pagination>
					<v-pagination
						class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
						style="justify-content: flex-end;"
						v-model="currPageNo"
						:length="+pageTotal"
					></v-pagination>
                </div> -->
			</v-card>
		</template>

		<template v-if="radioRow == 'rk'">
			<v-card flat class="pa-2 result-div mt-4 mt-md-8 mt-lg-10" style="padding:0px;margin-top: 10px !important;">
				<v-data-table
					class="bit-table"
					:headers="headers_rk"
					:items="rk"
					:mobile-breakpoint="959"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
				>
					<template v-slot:item.valueA="{ item }">
						<template>
                            <v-text-field
                                v-model="item.xzqh"
                                label="输入行政区划"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                                
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueB="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwmc"
                                label="输入用户单位名称"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueC="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwzjhm"
                                label="输入用户单位证件号"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueD="{ item }">
						<template>
                            <v-text-field
                                v-model="item.rkxtmc"
                                label="输入入口系统名称"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueE="{ item }">
						<template>
                            <v-text-field
                                v-model="item.sm"
                                label="输入说明"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

			    	<template v-slot:item.btns="{ item }">
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="save(item)">
                             保存
							</v-btn>
							<v-btn class="ml-1 l0" color="error" @click="Delete(item)">
                             删除
							</v-btn>
						</template>
					</template>

					<!-- 未获取到或匹配到数据 start -->
					<template v-slot:no-data>
						<bit-empty tip="未获取到数据"></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip="未匹配到数据"></bit-empty>
					</template>
					<!-- 未获取到或匹配到数据 end -->
				</v-data-table>

                <!-- <div class="text-center pt-2">
                    <v-pagination class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10" style="justify-content: flex-end;" v-model="page" :length="pageCount"></v-pagination>
					<v-pagination
						class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
						style="justify-content: flex-end;"
						v-model="currPageNo"
						:length="+pageTotal"
					></v-pagination>
                </div> -->
			</v-card>
		</template>

		<template v-if="radioRow == 'kj'">
			<v-card flat class="pa-2 result-div mt-4 mt-md-8 mt-lg-10" style="padding:0px;margin-top: 10px !important;">
				<v-data-table
					class="bit-table"
					:headers="headers_kj"
					:items="kj"
					:mobile-breakpoint="959"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
				>
					<template v-slot:item.valueA="{ item }">
						<template>
                            <v-text-field
                                v-model="item.xzqh"
                                label="输入行政区划"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                                
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueB="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwmc"
                                label="输入用户单位名称"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueC="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwzjhm"
                                label="输入用户单位证件号"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueD="{ item }">
						<template>
                            <v-text-field
                                v-model="item.kjzb"
                                label="输入空间坐标"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueE="{ item }">
						<template>
                            <v-text-field
                                v-model="item.sm"
                                label="输入说明"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

			    	<template v-slot:item.btns="{ item }">
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="save(item)">
                             保存
							</v-btn>
							<v-btn class="ml-1 l0" color="error" @click="Delete(item)">
                             删除
							</v-btn>
						</template>
					</template>

					<!-- 未获取到或匹配到数据 start -->
					<template v-slot:no-data>
						<bit-empty tip="未获取到数据"></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip="未匹配到数据"></bit-empty>
					</template>
					<!-- 未获取到或匹配到数据 end -->
				</v-data-table>

                <!-- <div class="text-center pt-2">
                    <v-pagination class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10" style="justify-content: flex-end;" v-model="page" :length="pageCount"></v-pagination>
					<v-pagination
						class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
						style="justify-content: flex-end;"
						v-model="currPageNo"
						:length="+pageTotal"
					></v-pagination>
                </div> -->
			</v-card>
		</template>

		<template v-if="radioRow == 'yfwq'">
			<v-card flat class="pa-2 result-div mt-4 mt-md-8 mt-lg-10" style="padding:0px;margin-top: 10px !important;">
				<v-data-table
					class="bit-table"
					:headers="headers_yfwq"
					:items="yfwq"
					:mobile-breakpoint="959"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
				>
					<template v-slot:item.valueA="{ item }">
						<template>
                            <v-text-field
                                v-model="item.xzqh"
                                label="输入行政区划"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                                
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueB="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwmc"
                                label="输入用户单位名称"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueC="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwzjhm"
                                label="输入用户单位证件号"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueD="{ item }">
						<template>
                            <v-text-field
                                v-model="item.fwqlb"
                                label="输入服务器类别"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueE="{ item }">
						<template>
                            <v-text-field
                                v-model="item.sjkmc"
                                label="输入数据库名称"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueF="{ item }">
						<template>
                            <v-text-field
                                v-model="item.uriip"
                                label="输入uriIP"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueG="{ item }">
						<template>
                            <v-text-field
                                v-model="item.uriym"
                                label="输入uri域名"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueH="{ item }">
						<template>
                            <v-text-field
                                v-model="item.sm"
                                label="输入说明"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

			    	<template v-slot:item.btns="{ item }">
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="save(item)">
                             保存
							</v-btn>
							<v-btn class="ml-1 l0" color="error" @click="Delete(item)">
                             删除
							</v-btn>
						</template>
					</template>

					<!-- 未获取到或匹配到数据 start -->
					<template v-slot:no-data>
						<bit-empty tip="未获取到数据"></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip="未匹配到数据"></bit-empty>
					</template>
					<!-- 未获取到或匹配到数据 end -->
				</v-data-table>

                <!-- <div class="text-center pt-2">
                    <v-pagination class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10" style="justify-content: flex-end;" v-model="page" :length="pageCount"></v-pagination>
					<v-pagination
						class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
						style="justify-content: flex-end;"
						v-model="currPageNo"
						:length="+pageTotal"
					></v-pagination>
                </div> -->
			</v-card>
		</template>

		<template v-if="radioRow == 'sc'">
			<v-card flat class="pa-2 result-div mt-4 mt-md-8 mt-lg-10" style="padding:0px;margin-top: 10px !important;">
				<v-data-table
					class="bit-table"
					:headers="headers_sc"
					:items="sc"
					:mobile-breakpoint="959"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
				>
					<template v-slot:item.valueA="{ item }">
						<template>
                            <v-text-field
                                v-model="item.xzqh"
                                label="输入行政区划"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                                
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueB="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwmc"
                                label="输入用户单位名称"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueC="{ item }">
						<template>
                            <v-text-field
                                v-model="item.yhdwzjhm"
                                label="输入用户单位证件号"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueD="{ item }">
						<template>
                            <v-text-field
                                v-model="item.scbgwhlb"
                                label="输入输出报告维护类别"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueE="{ item }">
						<template>
                            <v-text-field
                                v-model="item.ywlb"
                                label="输入业务类别"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueF="{ item }">
						<template>
                            <v-text-field
                                v-model="item.scbglb"
                                label="输入输出报告类别"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueG="{ item }">
						<template>
                            <v-text-field
                                v-model="item.scbgmc"
                                label="输入输出报告名称"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

					<template v-slot:item.valueH="{ item }">
						<template>
                            <v-text-field
                                v-model="item.sm"
                                label="输入说明"
                                solo
                                flat
                                hide-details
                                style="margin-left:-10px;"
                            ></v-text-field>
						</template>
					</template>

			    	<template v-slot:item.btns="{ item }">
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="save(item)">
                             保存
							</v-btn>
							<v-btn class="ml-1 l0" color="error" @click="Delete(item)">
                             删除
							</v-btn>
						</template>
					</template>

					<!-- 未获取到或匹配到数据 start -->
					<template v-slot:no-data>
						<bit-empty tip="未获取到数据"></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip="未匹配到数据"></bit-empty>
					</template>
					<!-- 未获取到或匹配到数据 end -->
				</v-data-table>

                <!-- <div class="text-center pt-2">
                    <v-pagination class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10" style="justify-content: flex-end;" v-model="page" :length="pageCount"></v-pagination>
					<v-pagination
						class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
						style="justify-content: flex-end;"
						v-model="currPageNo"
						:length="+pageTotal"
					></v-pagination>
                </div> -->
			</v-card>
		</template>

		<div class="text-center pt-2">
			<v-pagination
				class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
				style="justify-content: flex-end;"
				v-model="currPageNo"
				:length="+pageTotal"
			></v-pagination>
		</div>

		<template>
			<v-speed-dial
				style="margin-bottom:120px;"
				bottom
				right
				fixed
				direction="left"
				:open-on-hover="$vuetify.breakpoint.mdAndUp"
				transition="slide-x-reverse-transition"
			>
				<template v-slot:activator>
					<v-btn @click="add" color="blue darken-2" dark fab>
						<span>添加</span>
					</v-btn>
				</template>
			</v-speed-dial>
		</template>

        <!-- <back-Top></back-Top> -->

    </v-container>
</template>
<script>
/*eslint_disable*/
export default {
	name:'index',
    components: {
        //backTop: () => import("../../components/backtop/index"),
    },
	data(){
	    return{
			radioRow:"yhmk",
			pageTotal: 0, //总页数
			currPageNo: 1, //当前页
            search: '',
            headers_yhmk: [
				{ text: '行政区划', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueA' },
				{ text: '用户单位名称', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueB' },
				{ text: '用户单位证件号', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueC' },
				{ text: '模块名称', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueD' },
				{ text: '说明', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueE' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
			],
            headers_rk: [
				{ text: '行政区划', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueA' },
				{ text: '用户单位名称', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueB' },
				{ text: '用户单位证件号', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueC' },
				{ text: '入口系统名称', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueD' },
				{ text: '说明', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueE' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
			],
            headers_kj: [
				{ text: '行政区划', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueA' },
				{ text: '用户单位名称', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueB' },
				{ text: '用户单位证件号', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueC' },
				{ text: '空间坐标', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueD' },
				{ text: '说明', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueE' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
			],
            headers_yfwq: [
				{ text: '行政区划', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueA' },
				{ text: '用户单位名称', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueB' },
				{ text: '用户单位证件号', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueC' },
				{ text: '服务器类别', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueD' },
				{ text: '数据库名称', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueE' },
				{ text: 'uriIP', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueF' },
				{ text: 'uri域名', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueG' },
				{ text: '说明', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueH' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
			],
            headers_sc: [
				{ text: '行政区划', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueA' },
				{ text: '用户单位名称', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueB' },
				{ text: '用户单位证件号', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueC' },
				{ text: '输出报告维护类别', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueD' },
				{ text: '业务类别', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueE' },
				{ text: '输出报告类别', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueF' },
				{ text: '输出报告名称', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueG' },
				{ text: '说明', align: 'start',justify: 'end', sortable: false, class: 'bit-table-header', width: '', value: 'valueH' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
			],
            page:1,
            pageCount: 0,
            itemsPerPage: 5,
            aaa:'',
            inputs:'',
            yhmk:[],
			rk:[],
			kj:[],
			yfwq:[],
			sc:[],
			pageSize:6,
	    }
	},
	watch: {
		currPageNo(nV, oV) {
			if(this.radioRow == "yhmk"){
				this.getYhmk();
			}
			if(this.radioRow == "rk"){
				this.getRk();
			}
			if(this.radioRow == "kj"){
				this.getKj();
			}
			if(this.radioRow == "sc"){
				this.getSc();
			}
			if(this.radioRow == "yfwq"){
				this.getYfwq();
			}
		}
	},
    created() {
		this.getYhmk();
    },
	async mounted() {

	},
	methods:{
		getYhmk(){
			this.$http.post('/bms/maintain/page/bms_yhmk', {currPageNo:this.currPageNo,pageSize:6}).then(res => {
				console.log(res);
				this.yhmk = res.rows;
				this.pageSize = +res.pageSize;
				this.currPageNo = +res.currPageNo;
				this.pageTotal = +res.pageTotal;
				this.total = +res.total;
			});
		},
		getRk(){
			this.$http.post('/bms/maintain/page/bms_rk', {currPageNo:this.currPageNo,pageSize:6}).then(res => {
				console.log(res);
				this.rk = res.rows;
				this.pageSize = +res.pageSize;
				this.currPageNo = +res.currPageNo;
				this.pageTotal = +res.pageTotal;
				this.total = +res.total;
			});
		},
		getKj(){
			this.$http.post('/bms/maintain/page/bms_kj', {currPageNo:this.currPageNo,pageSize:6}).then(res => {
				console.log(res);
				this.kj = res.rows;
				this.pageSize = +res.pageSize;
				this.currPageNo = +res.currPageNo;
				this.pageTotal = +res.pageTotal;
				this.total = +res.total;
			});
		},
		getSc(){
			this.$http.post('/bms/maintain/page/bms_sc', {currPageNo:this.currPageNo,pageSize:6}).then(res => {
				console.log(res);
				this.sc = res.rows;
				this.pageSize = +res.pageSize;
				this.currPageNo = +res.currPageNo;
				this.pageTotal = +res.pageTotal;
				this.total = +res.total;
			});
		},
		getYfwq(){
			this.$http.post('/bms/maintain/page/bms_uri', {currPageNo:this.currPageNo,pageSize:6}).then(res => {
				console.log(res);
				this.yfwq = res.rows;
				this.pageSize = +res.pageSize;
				this.currPageNo = +res.currPageNo;
				this.pageTotal = +res.pageTotal;
				this.total = +res.total;
			});
		},
		async Delete(item){
			if(this.radioRow == "yhmk"){
				if(!item.xh){
					item.sfyx = "0";
					this.yhmk.splice(
						this.yhmk.findIndex((val) => val.sfyx && val.sfyx === "0"),
						1
					);
					return;
				}else{
					this.$confirm("是否删除该条数据?", [
						{ text: "否" },
						{
							text: "是",
							onPress: () => {
								this.$http.get('/bms/maintain/delete/bms_yhmk/' + item.xh).then(res => {
									this.$message.success('删除成功');
									console.log("pageSize",this.pageSize);
									console.log("currPageNo",this.currPageNo);
									if((this.yhmk.length == 1) && (this.currPageNo > 1)){
										this.currPageNo--;
										console.log("111aaa");
									}
									this.getYhmk();
								});
							},
						},
					]);
				}
			}
			if(this.radioRow == "rk"){
				if(!item.xh){
					item.sfyx = "0";
					this.rk.splice(
						this.rk.findIndex((val) => val.sfyx && val.sfyx === "0"),
						1
					);
					return;
				}else{
					this.$confirm("是否删除该条数据?", [
						{ text: "否" },
						{
							text: "是",
							onPress: () => {
								this.$http.get('/bms/maintain/delete/bms_rk/' + item.xh).then(res => {
									this.$message.success('删除成功');
									if((this.rk.length == 1) && (this.currPageNo > 1)){
										this.currPageNo--;
									}
									this.getRk();
								});
							},
						},
					]);
				}
			}
			if(this.radioRow == "kj"){
				if(!item.xh){
					item.sfyx = "0";
					this.kj.splice(
						this.kj.findIndex((val) => val.sfyx && val.sfyx === "0"),
						1
					);
					return;
				}else{
					this.$confirm("是否删除该条数据?", [
						{ text: "否" },
						{
							text: "是",
							onPress: () => {
								this.$http.get('/bms/maintain/delete/bms_kj/' + item.xh).then(res => {
									this.$message.success('删除成功');
									if((this.kj.length == 1) && (this.currPageNo > 1)){
										this.currPageNo--;
									}
									this.getKj();
								});
							},
						},
					]);
				}
			}
			if(this.radioRow == "yfwq"){
				if(!item.xh){
					item.sfyx = "0";
					this.yfwq.splice(
						this.yfwq.findIndex((val) => val.sfyx && val.sfyx === "0"),
						1
					);
					return;
				}else{
					this.$confirm("是否删除该条数据?", [
						{ text: "否" },
						{
							text: "是",
							onPress: () => {
								this.$http.get('/bms/maintain/delete/bms_uri/' + item.xh).then(res => {
									this.$message.success('删除成功');
									if((this.yfwq.length == 1) && (this.currPageNo > 1)){
										this.currPageNo--;
									}
									this.getYfwq();
								});
							},
						},
					]);
				}
			}
			if(this.radioRow == "sc"){
				if(!item.xh){
					item.sfyx = "0";
					this.sc.splice(
						this.sc.findIndex((val) => val.sfyx && val.sfyx === "0"),
						1
					);
					return;
				}else{
					this.$confirm("是否删除该条数据?", [
						{ text: "否" },
						{
							text: "是",
							onPress: () => {
								this.$http.get('/bms/maintain/delete/bms_sc/' + item.xh).then(res => {
									this.$message.success('删除成功');
									if((this.sc.length == 1) && (this.currPageNo > 1)){
										this.currPageNo--;
									}
									this.getSc();
								});
							},
						},
					]);
				}
			}
		},
		async save(item){
			if(this.radioRow == "yhmk"){
				await this.$http.post('/bms/maintain/save/bms_yhmk', item).then(res => {
					this.$message.success('保存成功');
					this.getYhmk();
				});
			}
			if(this.radioRow == "rk"){
				await this.$http.post('/bms/maintain/save/bms_rk', item).then(res => {
					this.$message.success('保存成功');
					this.getRk();
				});
			}
			if(this.radioRow == "kj"){
				await this.$http.post('/bms/maintain/save/bms_kj', item).then(res => {
					this.$message.success('保存成功');
					this.getKj();
				});
			}
			if(this.radioRow == "yfwq"){
				await this.$http.post('/bms/maintain/save/bms_uri', item).then(res => {
					this.$message.success('保存成功');
					this.getYfwq();
				});
			}
			if(this.radioRow == "sc"){
				await this.$http.post('/bms/maintain/save/bms_sc', item).then(res => {
					this.$message.success('保存成功');
					this.getSc();
				});
			}
        },
		add(){
			this.pageSize++;
			if(this.radioRow == "yhmk"){
				console.log(1111);
				this.yhmk.push({
					xzqh:"",
					yhdwmc:"",
					yhdwzjhm:"",
					mkmc:"",
					sm:"",
					sfyx: "1",
				});
			}
			if(this.radioRow == "rk"){
				this.rk.push({
					xzqh:"",
					yhdwmc:"",
					yhdwzjhm:"",
					rkxtmc:"",
					sm:"",
					sfyx: "1",
				});
			}
			if(this.radioRow == "kj"){
				this.kj.push({
					xzqh:"",
					yhdwmc:"",
					yhdwzjhm:"",
					kjzb:"",
					sm:"",
					sfyx: "1",
				});
			}
			if(this.radioRow == "sc"){
				this.sc.push({
					xzqh:"",
					yhdwmc:"",
					yhdwzjhm:"",
					scbgwhlb:"",
					ywlb:"",
					scbglb:"",
					scbgmc:"",
					sm:"",
					sfyx: "1",
				});
			}
			if(this.radioRow == "yfwq"){
				this.yfwq.push({
					xzqh:"",
					yhdwmc:"",
					yhdwzjhm:"",
					fwqlb:"",
					sjkmc:"",
					uriip:"",
					uriym:"",
					sm:"",
					sfyx: "1",
				});
			}
		},
		async changeRadio(item){
			console.log("item---");
			console.log(item);
			this.currPageNo = 1;
			if(item == "yhmk"){
				await this.getYhmk();
			}
			if(item == "rk"){
				await this.getRk();
			}
			if(item == "kj"){
				await this.getKj();
			}
			if(item == "sc"){
				await this.getSc();
			}
			if(item == "yfwq"){
				await this.getYfwq();
			}
		},
	}
	
}
</script>
<style lang="scss">
.list{
    .v-data-table th {
        height: 0px!important;
    }
    .v-application {
        // line-height: 3.5!important;
    }
    .v-data-table__mobile-row{
        height: 50px!important;
        line-height: 50px!important;
    }
}

</style>
