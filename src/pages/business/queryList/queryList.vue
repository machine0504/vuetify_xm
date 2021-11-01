<template>
    <div class='page-list'>
        <div class="container-div testflex" style="width: 100%;height: 100%;position: relative;overflow: hidden;">
            <!-- 滚动预警信息 -->
			<div class='father-notice'>
				 <notice ref="notice" text=""></notice>
			</div>
           
            <!-- 授权提示信息 -->
			<div class='scroll-text'></div>
            <div class="tip-div" ref="tipDiv" v-if='false'>
					<template>
						<span>王小天(盐城市方先锋房地产经纪有限公司)!</span>
						<span>邀请您授权:测试业务</span>
					</template>
			</div>

            <!-- 搜索信息区域 -->
            <div class="search-div" ref="searchDiv">
					<div class="r" >
						<template >
							<bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
							<bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
							<!-- 现房才有不动产单元号搜索条件 -->
							<bit-input v-if="ywdy.hddy.llywmc.indexOf('现房') != -1" class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
						</template>
						<template v-if="$bit.deviceType=='PC'">
							<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn1">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 9px">mdi-card-account-details-outline</v-icon>
								读卡
							</v-btn>
						</template>
						<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn2">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
							搜索
						</v-btn>
						<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary"  @click.prevent="goApplyFn1">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-chevron-right</v-icon>
							申请
						</v-btn>
					</div>
				</div>

            <!-- 盐城多选 -->
             <div ref="selectDiv" class="select-div">
					<v-switch v-if="versionType.indexOf('盐城') != -1&&ywdy.hddy.llywmc.indexOf('存量房')==-1" :disabled="listData.length<2" class="bit-list-switch" v-model="showSelect" label="住宅+车库(车位)"></v-switch>
			</div>

                <!-- 表格数据区域 -->
            <div ref="resultDiv" :class="{'tableisphone':$bit.deviceType!=='PC'}" class="result-div mt-1 mt-md-3 mt-lg-3" v-pullLoading:[listLoad]="pullLoadingFn" :style="{width:$bit.deviceType=='PC'?'calc(100% + 17px)':'100%'}">
					<v-data-table
						class="bit-table"
						:headers="headers"
						:items="listData"
						item-key="uuid"
						:mobile-breakpoint="959"
						hide-default-footer
						fixed-header
						disable-pagination
						disable-filtering
						disable-sort
						:show-select="showSelect"
						:single-select="false"
						v-model="selected"
					>
						<template v-slot:header.data-table-select></template>
						<!-- 按钮 -->
						<template v-slot:item.btns="{ item }">
							<!-- 业务办理 房 -->
							<template v-if="ywdy.hddy.llywmc.indexOf('存量房') != -1 || ywdy.hddy.llywmc.indexOf('现房') != -1">
								<v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
									申请
									<v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
								</v-btn>
							</template>
							<template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1">
								<v-btn class="ml-1 l0" color="primary" @click="goLPBFn(item)">
									楼盘表
									<v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
								</v-btn>
							</template>
						</template>
			
						<!-- 是否已查封 -->
						<template v-slot:item.sfcf="{ item }">
							<!-- 业务办理 房 -->
							<template>
								<span v-if="item.sfcf == '是'" style="color: #ff5252; font-weight: 700">{{ item.sfcf }}</span>
								<span v-else style="font-weight: 700">{{ item.sfcf }}</span>
							</template>
						</template>
			
						<!-- 是否已抵押 -->
						<template v-slot:item.sfdy="{ item }">
							<!-- 业务办理 房 -->
							<template>
								<span v-if="item.sfdy == '是'" style="color: #ff5252; font-weight: 700">{{ item.sfdy }}</span>
								<span v-else style="font-weight: 700">{{ item.sfdy }}</span>
							</template>
						</template>
			
						<!-- 是否已落宗 -->
						<template v-slot:item.hdjdydm="{ item }">
							<!-- 业务办理 房 -->
							<template>
								<span v-if="item.hdjdydm && item.hdjdydm.length == 28" style="font-weight: 700">是</span>
								<span v-else style="color: #ff5252; font-weight: 700">否</span>
							</template>
						</template>
			
						<!-- 备注 -->
						<template v-slot:item.bz="{ item }">
							<template>
								<span v-if="item.bz" style="color: #ff5252">{{ item.bz }}</span>
							</template>
						</template>
			
						<!-- 多选车位勾选抵押 -->
						<template v-slot:item.sfcjdyyw="{ item }">
							<!-- 业务办理 房 -->
							<template v-if="ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1">
								<span v-if="(item.ghyt + '').indexOf('住宅') != -1">{{ sfcjdyywFn('是', item) }}</span>
								<span v-else>
									<!-- <v-radio-group v-model="item.sfcjdyyw" row>
										<v-radio label="是" value="是"></v-radio>
										<v-radio color="#ff5252" label="否" value="否" selected></v-radio>
									</v-radio-group> -->
									<bit-checkbox radio v-model="item.sfcjdyyw" :items="[{text:'是',value:'是'},{text:'否',value:'否',color:'#ff5252'}]"></bit-checkbox>
								</span>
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
                
			<!-- pc端分页区域 -->
            
            <!-- 下方按钮区域 -->
            <div class="create-btn-div" v-if="showSelect"><span class="create-btn" title="申请" @click.prevent="goApplyFn1">申请</span></div>
			<div ><span class="create-btn" title="申请" @click.prevent="goApplyFn1">申请</span></div>

			<moneytest :showMoneyBox='moneyTesta' @showbox='ceshibox'></moneytest>
        </div>
    </div>
</template>

<script src="./queryListIndex.js"></script>

<style lang="scss" src="./queryListIndex.scss" scoped>

</style>
