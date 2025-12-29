<template>
  <div class="page-detail" ref="pageDetail" v-if="!isLoad">
    <!-- 滚动提示 -->
    <!-- <template v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
			<notice ref="notice" text="温馨提示：提交管理部门受理后，请购房人再交款。"></notice>
			<div style="width:0;height: 21px;"></div>
		</template> -->
    <v-tabs v-model="tab" :id="versionType.indexOf('宝鸡')!=-1?'bit-tabs2':''" class="bit-tabs1" :class="{ vertical: $bit.deviceType == 'PC' }" dark center-active :centered="false" :vertical="$bit.deviceType == 'PC' ? true : false" :grow="$bit.deviceType == 'PC' ? false : true" :prev-icon="undefined" :next-icon="undefined">
      <!-- 2020-12-22 最新排序 -->
      <!-- 业务 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'hd'">
            <v-tab :href="`#tab_hd_${index}`" :key="'index_hd' + index" :title="configName.group_hd_name">
              <img src="../../assets/new_staff/业务选中.svg" v-if="tab==`tab_hd_${index}`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/业务.svg" v-if="tab!=`tab_hd_${index}`&&$bit.deviceType == 'PC'">
              <span>{{ configName.group_hd_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_hd_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_hd_${index}`" :key="'index_hd' + index">
              <hd2 :ref="`tab_hd_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></hd2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 已登房 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'yd_f'">
            <v-tab :href="`#tab_yd_f_${index}`" :key="'index_yd_f' + index" :title="configName.group_yd_f_name">
              <img src="../../assets/new_staff/不动产选中.svg" v-if="tab==`tab_yd_f_${index}`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/不动产.svg" v-if="tab!=`tab_yd_f_${index}`&&$bit.deviceType == 'PC'">
              <span>{{ configName.group_yd_f_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_yd_f_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_yd_f_${index}`" :key="'index_yd_f' + index">
              <div v-if="ywdy.hddy.sjywmc=='现房限制新建'||ywdy.hddy.sjywmc=='现房限制注销'">
                 <bit-title >{{ hCountNo >= 1 ? `(总套数:${hCountNo})` : '' }}  </bit-title>
                   <v-row class="pa-0 ma-0" v-for="(item, i) in xzhlist" :key="i + 'loupan'">
                    <lpb :multipleChoice="ywdy.hddy.sjywmc=='现房限制新建'||ywdy.hddy.sjywmc=='现房限制注销'" :hddy="ywdy.hddy" @changehouse="changehouse" :data="$bit.housesGroupFn(item.hlist)" :zl="item.zl" ref="lpb"></lpb>
                  </v-row> 
              </div>
              <ydF2 v-else-if="versionType.indexOf('北海')<0||(ywdy.hddy.sjywmc!='期房限制备案新建'&&ywdy.hddy.sjywmc!='期房限制备案注销')||xzhlist.length<1" :ref="`tab_yd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydF2>
             
              <div v-else>
                <bit-title >{{ hCountNo >= 1 ? `(总套数:${hCountNo})` : '' }}  </bit-title>
                <v-row class="pa-0 ma-0" v-for="(item, i) in xzhlist" :key="i + 'loupan'">
                  <lpb :multipleChoice="ywdy.hddy.sjywmc=='期房限制备案新建'||ywdy.hddy.sjywmc=='期房限制备案注销'" :hddy="ywdy.hddy" @changehouse="changehouse" :data="$bit.housesGroupFn(item.hlist)" :zl="item.zl" ref="lpb"></lpb>
                </v-row>
              </div>

            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 将登房 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'jd_f'">
            <v-tab :href="`#tab_jd_f_${index}`" :key="'index_jd_f' + index" :title="configName.group_jd_f_name">
              <img src="../../assets/new_staff/不动产选中.svg" v-if="tab==`tab_jd_f_${index}`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/不动产.svg" v-if="tab!=`tab_jd_f_${index}`&&$bit.deviceType == 'PC'">
              <span>{{ configName.group_jd_f_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_jd_f_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_jd_f_${index}`" :key="'index_jd_f' + index">
              <jdF2 :ref="`tab_jd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdF2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 已登权利 -->
      <!-- 首次抵押时，不显示此分组；二次抵押时，显示分组名称为：老抵押权。存量房抵押登记申请表v20201128-1 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="showql&&sort.module == 'yd_ql' && (ywdy.hddy.hdczqllb != '抵押权' || (ywdy.hddy.hdczqllb == '抵押权' && $bit.isSCDYFn(modulesData) == '否'))">
            <template v-if="ywdy.hddy.hdczqllb == '抵押权' && $bit.isSCDYFn(modulesData) == '否'">
              <v-tab :href="`#tab_yd_ql_${index}`" :key="'index_yd_ql' + index" :title="'老抵押权'">
                <img src="../../assets/new_staff/转出方物权选中.svg" v-if="tab==`tab_yd_ql_${index}`&&$bit.deviceType == 'PC'">
                <img src="../../assets/new_staff/转出方物权.svg" v-if="tab!=`tab_yd_ql_${index}`&&$bit.deviceType == 'PC'">
                <span>老抵押权</span>
                <span class="bit-hidden">{{ initTabFn(`tab_yd_ql_${index}`) }}</span>
              </v-tab>
            </template>
            <template v-else>
              <v-tab :href="`#tab_yd_ql_${index}`" :key="'index_yd_ql' + index" :title="configName.group_yd_ql_name">
                <img src="../../assets/new_staff/转出方物权选中.svg" v-if="tab==`tab_yd_ql_${index}`&&$bit.deviceType == 'PC'">
                <img src="../../assets/new_staff/转出方物权.svg" v-if="tab!=`tab_yd_ql_${index}`&&$bit.deviceType == 'PC'">
                <span>{{ configName.group_yd_ql_name }}</span>
                <span class="bit-hidden">{{ initTabFn(`tab_yd_ql_${index}`) }}</span>
              </v-tab>
            </template>
            <v-tab-item :value="`tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
              <ydQl2 :ref="`tab_yd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydQl2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 已登人 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'yd_gr'">
            <v-tab :href="`#tab_yd_gr_${index}`" :key="'index_yd_gr' + index" :title="configName.group_yd_gr_name">
              <img src="../../assets/new_staff/转出方选中.svg" v-if="tab==`tab_yd_gr_${index}`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/转出方.svg" v-if="tab!=`tab_yd_gr_${index}`&&$bit.deviceType == 'PC'">
              <span>{{ configName.group_yd_gr_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_yd_gr_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
              <ydGr2 :ref="`tab_yd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydGr2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 将登人 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'jd_gr'">
            <v-tab :href="`#tab_jd_gr_${index}`" :key="'index_jd_gr' + index" :title="configName.group_jd_gr_name">
              <img src="../../assets/new_staff/存入方选中.svg" v-if="tab==`tab_jd_gr_${index}`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/存入方.svg" v-if="tab!=`tab_jd_gr_${index}`&&$bit.deviceType == 'PC'">
              <span>{{ configName.group_jd_gr_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_jd_gr_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
              <jdGr2 :ref="`tab_jd_gr_${index}`" :showqlinfo='showql' :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdGr2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 将登权利 -->
      <!-- 首次抵押时，显示分组名称为：抵押权；二次抵押时，显示分组名称为：新抵押权。 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="!qlhb&&showql&&sort.module == 'jd_ql'">
            <template v-if="ywdy.hddy.hdczqllb == '抵押权' && $bit.isSCDYFn(modulesData) == '是'">
              <v-tab :href="`#tab_jd_ql_${index}`" :key="'index_jd_ql' + index" :title="'抵押权'">
                <img src="../../assets/new_staff/转入方物权选中.svg" v-if="tab==`tab_jd_ql_${index}`&&$bit.deviceType == 'PC'">
                <img src="../../assets/new_staff/转入方物权.svg" v-if="tab!=`tab_jd_ql_${index}`&&$bit.deviceType == 'PC'">
                <span>抵押权</span>
                <span class="bit-hidden">{{ initTabFn(`tab_jd_ql_${index}`) }}</span>
              </v-tab>
            </template>
            <template v-else-if="ywdy.hddy.hdczqllb == '抵押权' && $bit.isSCDYFn(modulesData) == '否'">
              <v-tab :href="`#tab_jd_ql_${index}`" :key="'index_jd_ql' + index" :title="'新抵押权'">
                <img src="../../assets/new_staff/转入方物权选中.svg" v-if="tab==`tab_jd_ql_${index}`&&$bit.deviceType == 'PC'">
                <img src="../../assets/new_staff/转入方物权.svg" v-if="tab!=`tab_jd_ql_${index}`&&$bit.deviceType == 'PC'">
                <span>新抵押权</span>
                <span class="bit-hidden">{{ initTabFn(`tab_jd_ql_${index}`) }}</span>
              </v-tab>
            </template>
            <template v-else>
              <v-tab :href="`#tab_jd_ql_${index}`" :key="'index_jd_ql' + index" :title="configName.group_jd_ql_name">
                <img src="../../assets/new_staff/转入方物权选中.svg" v-if="tab==`tab_jd_ql_${index}`&&$bit.deviceType == 'PC'">
                <img src="../../assets/new_staff/转入方物权.svg" v-if="tab!=`tab_jd_ql_${index}`&&$bit.deviceType == 'PC'">
                <span>{{ configName.group_jd_ql_name }}</span>
                <span class="bit-hidden">{{ initTabFn(`tab_jd_ql_${index}`) }}</span>
              </v-tab>
            </template>
            <v-tab-item :value="`tab_jd_ql_${index}`" :key="'index_jd_ql' + index">
              <jdQl2 :ref="`tab_jd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdQl2>
            </v-tab-item>
          </template>
        </template>
      </template>
      <!-- 解除限制方 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'jd_gr'&&ywdy.hddy.hdczqllb == '限制权'&&ywdy.hddy.llywmc.indexOf('注销')!=-1&&versionType.indexOf('邢台')!=-1">
            <v-tab :href="`#tab_jcxzf_${index}`" :key="'index_jcxzf' + index" title="解除限制方">
              <img src="../../assets/new_staff/默认选中.svg" v-if="tab==`tab_jcxzf_${index}`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/默认.svg" v-if="tab!=`tab_jcxzf_${index}`&&$bit.deviceType == 'PC'">
              <span>解除限制方</span>
              <span class="bit-hidden">{{ initTabFn(`tab_jcxzf_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_jcxzf_${index}`" :key="'index_jcxzf' + index">
              <jcxzf :ref="`tab_jcxzf_${index}`" title="解除限制方" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jcxzf>
            </v-tab-item>
          </template>
        </template>
      </template>
      <!-- 解除限制权-->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'jd_ql'&&ywdy.hddy.hdczqllb == '限制权'&&ywdy.hddy.llywmc.indexOf('注销')!=-1&&versionType.indexOf('邢台')!=-1">
            <v-tab :href="`#tab_jcxzq_${index}`" :key="'index_jcxzq' + index" title="解除限制权">
              <img src="../../assets/new_staff/默认选中.svg" v-if="tab==`tab_jcxzq_${index}`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/默认.svg" v-if="tab!=`tab_jcxzq_${index}`&&$bit.deviceType == 'PC'">
              <span>解除限制权</span>
              <span class="bit-hidden">{{ initTabFn(`tab_jcxzq_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_jcxzq_${index}`" :key="'index_jcxzq' + index">
              <jcxzq :ref="`tab_jcxzq_${index}`" title="解除限制权" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jcxzq>
            </v-tab-item>
          </template>
        </template>
      </template>
      <!-- 水电气 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="$bitconfig.showGH(ywdy.hddy)&&ywdy.hddy.sjywmc.indexOf('存量房异议登记')==-1&&ywdy.hddy.sjywmc.indexOf('存量房预告登记')==-1">
          <template>
            <v-tab :href="`#tab_gh_0`" :title="'联动过户'">
              <img src="../../assets/new_staff/水电选中.svg" v-if="tab==`tab_gh_0`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/水电.svg" v-if="tab!=`tab_gh_0`&&$bit.deviceType == 'PC'">
              <span>联动过户</span>
              <span class="bit-hidden">{{ initTabFn(`tab_gh_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_gh_0`">
              <gh :ref="`tab_gh_0`" title="联动过户" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></gh>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 合同维护 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template>
          <template v-for="(ht, index) in htwh">
			  <template v-if="(giveupzjtg)||(ht.mc!='自愿放弃资管确认书')">
				<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index" :title="ht.mc">
				  <img src="../../assets/new_staff/买卖合同选中.svg" v-if="tab==`tab_htwh_${index}`&&$bit.deviceType == 'PC'&&(ht.mc=='买卖合同'||ht.mc=='租赁合同')">
				  <img src="../../assets/new_staff/买卖合同.svg" v-if="tab!=`tab_htwh_${index}`&&$bit.deviceType == 'PC'&&(ht.mc=='买卖合同'||ht.mc=='租赁合同')">
				  <img src="../../assets/new_staff/询问笔录（转入方）选中.svg" v-if="tab==`tab_htwh_${index}`&&$bit.deviceType == 'PC'&&(ht.mc=='询问笔录(转入方)'||ht.mc=='询问笔录(抵押人)')">
				  <img src="../../assets/new_staff/询问笔录（转入方）.svg" v-if="tab!=`tab_htwh_${index}`&&$bit.deviceType == 'PC'&&(ht.mc=='询问笔录(转入方)'||ht.mc=='询问笔录(抵押人)')">
				  <img src="../../assets/new_staff/询问笔录（转出方）选中.svg" v-if="tab==`tab_htwh_${index}`&&$bit.deviceType == 'PC'&&(ht.mc=='询问笔录(转出方)'||ht.mc=='询问笔录(抵押权人)')">
				  <img src="../../assets/new_staff/询问笔录（转出方）.svg" v-if="tab!=`tab_htwh_${index}`&&$bit.deviceType == 'PC'&&(ht.mc=='询问笔录(转出方)'||ht.mc=='询问笔录(抵押权人)')">
				  <span>{{ ht.mc }}</span>
				  <span class="bit-hidden">{{ initTabFn(`tab_htwh_${index}`) }}</span>
				</v-tab>
				<v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
				  <template v-if="ht.lj.indexOf('editContractCol') != -1">
					<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
				  </template>
				  <template v-else-if="ht.lj.indexOf('editContract') != -1">
					<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
				  </template>
				  <template v-else>
					<htyl :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htyl>
				  </template>
				</v-tab-item>
			 </template>
          </template>
        </template>
      </template>

      <!-- 合同预览 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template>
          <template v-for="(ht, index) in htyl">
			  <template v-if="(giveupzjtg)||(ht.mc!='自愿放弃资管确认书')">
				<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index" :title="ht.mc">
				  <img src="../../assets/new_staff/买卖合同选中.svg" v-if="tab==`tab_htyl_${index}`&&$bit.deviceType == 'PC'">
				  <img src="../../assets/new_staff/买卖合同.svg" v-if="tab!=`tab_htyl_${index}`&&$bit.deviceType == 'PC'">
				  <span>{{ ht.mc }}</span>
				  <span class="bit-hidden">{{ initTabFn(`tab_htyl_${index}`) }}</span>
				</v-tab>
				<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
				  <template v-if="ht.lj.indexOf('editContractCol') != -1">
					<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
				  </template>
				  <template v-else-if="ht.lj.indexOf('editContract') != -1">
					<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htwh>
				  </template>
				  <template v-else>
					<htyl :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`" :ywbh="ywbh"></htyl>
				  </template>
				</v-tab-item>
			 </template>
          </template>
        </template>
      </template>

      <!-- 土地出让金 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="ywdy.hddy.sjywmc.indexOf('注销') == -1&&ywdy.hddy.sjywmc.indexOf('存量房异议登记') == -1&&ywdy.hddy.sjywmc.indexOf('存量房预告登记') == -1&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.llywmc.indexOf('存量房') != -1&&versionType.indexOf('铜陵')!=-1">
          <template>
            <v-tab :href="`#tab_crj_0`" :key="'index_crj0'">
              <img src="../../assets/new_staff/默认选中.svg" v-if="tab==`tab_crj_0`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/默认.svg" v-if="tab!=`tab_crj_0`&&$bit.deviceType == 'PC'">
              <span>土地出让金</span>
              <span class="bit-hidden">{{ initTabFn(`tab_crj_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_crj_0`" :key="'tab_crj_0'">
              <crj notitle :ref="`tab_crj_0`" title="土地出让金" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></crj>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 资金监管 莫可衡20220427-002-->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="$bitconfig.showZJJG(ywdy.hddy,modulesData)">
          <template>
            <v-tab :href="`#tab_zjjg_0`" :key="'index_zjjg0'">
              <img src="../../assets/new_staff/资金监管选中.svg" v-if="tab==`tab_zjjg_0`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/资金监管.svg" v-if="tab!=`tab_zjjg_0`&&$bit.deviceType == 'PC'">
              <span>资金监管</span>
              <span class="bit-hidden">{{ initTabFn(`tab_zjjg_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_zjjg_0`" :key="'index_zjjg0'">
              <zjjg @giveup="giveupclick" notitle :ref="`tab_zjjg_0`" title="资金监管" :data="modulesData" :ywdy="ywdy" :htwh="htwh" :htyl="htyl" :ywbh="ywbh" :confirm="confirmData" :configName="configName"></zjjg>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 上传资料 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="zjlbData.length > 0">
          <template>
            <v-tab :href="`#tab_zjlb_0`" :title="'上传资料'" :key="'index_zjlb0'">
              <img src="../../assets/new_staff/上传资料选中.svg" v-if="tab==`tab_zjlb_0`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/上传资料.svg" v-if="tab!=`tab_zjlb_0`&&$bit.deviceType == 'PC'">
              <span>上传资料</span>
              <span class="bit-hidden">{{ initTabFn(`tab_zjlb_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_zjlb_0`" :key="'index_zjlb0'">
              <!-- <zjupload  :ywbh="ywbh" v-if="uploadState" @ZJdetail="editZj"></zjupload> -->
              <up-load :ref="`tab_zjlb_0`" :ywbh="ywbh" :zjlbData="zjlbData" @dzqmqz="dzqmqz" :uploadAble="ywdy.hddy.xtmc == '一体化'&&ywdy.hddy.hdwzh == '首活动'" :data="modulesData"></up-load>
            </v-tab-item>
          </template>
        </template>
      </template>
      <!-- ems -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="$bitconfig.showEMS(ywdy.hddy,confirmData)&&modulesData.kdxx.length>0">
          <template>
            <v-tab :href="`#tab_ems_0`" :title="'EMS快递'">
              <img src="../../assets/new_staff/默认选中.svg" v-if="tab==`tab_ems_0`&&$bit.deviceType == 'PC'">
              <img src="../../assets/new_staff/默认.svg" v-if="tab!=`tab_ems_0`&&$bit.deviceType == 'PC'">
              <span>EMS快递</span>
              <span class="bit-hidden">{{ initTabFn(`tab_ems_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_ems_0`">
              <ems :ref="`tab_ems_0`" title="EMS快递" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" :configName="configName"></ems>
            </v-tab-item>
          </template>
        </template>
      </template>
    </v-tabs>

    <!-- 按钮 -->
    <btn ref="btn" :btnType="btnType"></btn>


    <v-dialog v-model="submitDio" max-width="90%">
      <v-card v-if="submitDio">
        <v-card-title class="headline">
          <v-btn icon color="red" absolute :right="true" @click="dialog = !dialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <v-form ref="formsubmit" v-model="valid">
            <v-card-text>
              <bit-input label="请输入意见内容" v-model="yjnr"  />
            </v-card-text>
          </v-form>
        </v-card-text>
        <v-card-actions>
         
          <v-spacer></v-spacer>
          <v-btn class='huituianniu' color="#f54743" rounded @click="huitui">
            回退
          </v-btn>
          <v-btn class='tijiaoanniu' style='margin-left:30px'  rounded @click="tijiao">
            {{modulesData.hd.hdmc}}
          </v-btn>

        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import hd2 from '@/components/modules/hd2.vue';
import jdGr2 from '@/components/modules/jd-gr2.vue';
import jcxzf from '@/components/modules/jcxzf.vue';
import jdQl2 from '@/components/modules/jd-ql2.vue';
import jcxzq from '@/components/modules/jcxzq.vue';
import jdF2 from '@/components/modules/jd-f2.vue';
import ydF2 from '@/components/modules/yd-f2.vue';
import ydGr2 from '@/components/modules/yd-gr2.vue';
import ydQl2 from '@/components/modules/yd-ql2.vue';
import btn from '@/components/modules/btn';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import upLoad from '@/components/uploads/zjdata';
// import zjupload from '@/pages/staff/components/zjupload'
import ems from '@/components/modules/ems2.vue';
import gh from '@/components/modules/gh2.vue';
import zjjg from '@/components/modules/zjjg.vue';
import crj from '@/components/modules/crj.vue';


import { updateExportYb, updateContractContentTb, updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import lpb from "@/components/modules/lpb.vue";
import { formRules } from '@/common/validate-rules.js';
import notice from '@/components/notice/notice.vue';
export default {
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { hd2, jdGr2, jcxzf, jdQl2, jcxzq, jdF2, ydF2, ydGr2, ydQl2, btn, htcol, htwh, htyl, ems, gh, upLoad, zjjg, crj, lpb },
  data() {
    return {
      tabTimer: null,
      firstLoad: true,
      tabArr: [],
      tab: '',
      updateWdTb,
      updateExportYb,
      updateContractContentTb,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      isLoad: true,
      pageConfig: null,
      configName: {},
      ywbh: '',
      ywxh: '',
      ywdy: null,
      confirmData: {},
      modulesData: {},
      zjlbData: [],
      htwh: [],
      htyl: [],
      isFQR: '',
      btnType: {},
      isStaff: '',
      //新增
      uploadState: true,
      externalDevices: null,

      showql: true,
      //抵押权 是否需要合并到 抵押权人上面
      qlhb: false,
      formRules,

      //北海附件需要保存一个原始值
      fileInfo: [],
      sfzx: true,

      xzhlist: [],
      hCountNo:0,
      
      yjnr:'',
      submitDio:false,
	  //自愿放弃资金托管确认书
	  giveupzjtg: false,

    };
  },
  async activated() {

    if (this.$root.$children[0].$refs.externalDevices) {
      this.externalDevices = this.$root.$children[0].$refs.externalDevices;
    }
    if (this.$route.query.ywbh && this.$route.query.ywxh) {
      this.ywxh = this.$route.query.ywxh;
      this.ywbh = this.$route.query.ywbh;
      await this.init();
    } else {
      await this.$confirm('参数错误!', [
        {
          text: '知道了'
        }
      ]);
    }
  },
  async beforeRouteLeave(to, from, next) {
    this.hiddenLoadFn(false);
    next();
  },
  watch: {
    'modulesData.hd.ywxlxh'(nVal, oVal) {
      if(this.versionType.indexOf('北海') >= 0&&this.ywdy.hddy.sjywmc == '期房限制备案新建'){
        if((this.modulesData.hd.ywxlxh!='802062'&&this.modulesData.hd.ywxlxh!='802068')){
          if(this.zjlbData.length!=1){
            return false
          }
          this.fileInfo.forEach(item => {
            if (item.wjmc != '来文材料') {
              this.zjlbData.push(item)
            }
          })
        }else{
          this.zjlbData = this.zjlbData.filter(item => {
            return item.wjmc == '来文材料'
          })
        }
      }
      if(this.ywdy.hddy.sjywmc == '现房限制新建'||this.ywdy.hddy.sjywmc == '现房限制注销'){
        return false
      }
      this.ywxlChangeFn(nVal);
    },
    'modulesData.zjjg': {
      deep: true,
      handler(nVal, oVal) {
        if (this.modulesData.zjjg && this.modulesData.zjjg.jgxx && this.modulesData.zjjg.jgxx.cjjg) {
          if (this.versionType.indexOf('北海') >= 0) {
            let zr = true
            let zc = true
            this.zjlbData.forEach(item => {
              if (item.wjmc == '出卖人银行卡') {
                zc = false
              }
              if (item.wjmc == '买受人银行卡') {
                zr = false
              }
            })
            this.fileInfo.forEach(item => {
              if (item.wjmc == '出卖人银行卡' && zc == true) {
                this.zjlbData.unshift(item)
              }
              if (item.wjmc == '买受人银行卡' && zr == true) {
                this.zjlbData.unshift(item)
              }
            })
          }
        } else {
          if (this.versionType.indexOf('北海') >= 0) {
            this.zjlbData = this.zjlbData.filter(item => {
              return item.wjmc != '出卖人银行卡' && item.wjmc != '买受人银行卡'
            })
          }
        }
      }
    },
    tab(nVal, oVal) {
      //modulesData, hddy, ywxh, ywbh
      if (!this.firstLoad && this.ywdy.hddy.hdmc == '申请') {
        this.tabTimer = setTimeout(async () => {
          if (this.tabTimer) {
            clearTimeout(this.tabTimer);
          }
          // await this.$loading.show();
          // await this.saveDataFn();
          // //处理将登人与将登权
          // this.modulesData = this.dealJDRQFn();
          // await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
          // 	await this.$loading.hide();
          // });
        }, 0);
      }
    }
  },
  methods: {
	//放弃资金托管显示确认书
	giveupclick(data) {
	  this.giveupzjtg = data
	},
    //新增20210115
    editZj(data) {
      this.uploadState = data;
    },
    //初始化tab
    initTabFn(refTab) {
      if (this.tabArr.indexOf(refTab) == -1) {
        this.tabArr.push(refTab);
      }
      return '';
    },
    //初始化
    async init() {
      if (this.ywxh && this.ywbh) {
        await this.$loading.show();
        this.hiddenLoadFn(true);
        this.isLoad = true;
        this.tabArr = [];
        await this.getYwdyFn(async () => {
          //北海添加存量房判断
          if (((this.ywdy.hddy.sjywmc == '存量房买卖抵(买卖)' || this.ywdy.hddy.sjywmc == '存量房转移（买卖）')) && this.versionType.indexOf('北海') >= 0) {
            let zxjy = await this.$http.get('/validate/validate/is/delete?ywbh=' + this.ywbh)
            this.sfzx = zxjy.isPass
          }
          await this.getPageConfigFn(async () => {
            await this.getDetailDataFn(async () => {
              await this.getRightHolderConfirmData(async () => {
                await this.getHtFn(async () => {
                  await this.getZjlbFn(async () => {
                    await this.btnTypeFn();
                  });
                });
              });
            });
          });
        });
      } else {
        await this.$loading.hide();
        await this.$confirm('参数错误,缺少ywxh!', [
          {
            text: '知道了'
          }
        ]);
      }
    },
    //根据ywxh获取ywdy
    async getYwdyFn(callback) {
      console.log(5122, this.ywxh);
      await this.$api
        .getYwdy({ ywmcxh: this.ywxh })
        .then(async res => {
          this.ywdy = res;
          if (this.ywdy.ywxl.length == 0) {
            this.ywdy.ywxl.push(this.ywdy.hddy);
          }
          if (this.ywdy.hddy.hdczqllb == '限制权' && this.versionType.indexOf('济源') == -1 && this.versionType.indexOf('邢台') == -1 && this.versionType.indexOf('北海') == -1) {
            if (this.grInfo.dwinfo.dwlb.indexOf('法院') != -1) {
              this.ywdy.ywxl = this.ywdy.ywxl.filter(val => val.hdmc === '司法限制');
            } else if (this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('资规') != -1) {
              this.ywdy.ywxl = this.ywdy.ywxl.filter(val => val.hdmc === '行政限制');
            }
          }
          //添加延安判断方法
          if (this.versionType.indexOf('延安') >= 0) {
            if (this.ywdy.hddy.hdczqllb == '所有权' && this.ywdy.hddy.sjywmc.indexOf('存量房') >= 0 && this.ywdy.hddy.llywmc.indexOf('存量房抵押') < 0) {
              this.showql = false
            }
          }
          if (this.versionType.indexOf('延安') >= 0 && this.ywdy.hddy.sjywmc == '存量房抵押') {
            this.qlhb = true
          }
          if (callback) {
            callback();
          }
        })
        .catch(async err => {
          await this.$loading.hide();
        });
    },
    //根据ywxh获取pageConfig
    async getPageConfigFn(callback, ywxlxh) {
      if (!ywxlxh) {
        ywxlxh = this.ywdy.ywxl[0].ywdyxh;
      }
      await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, ywxlxh).then(async res => {
        if (res.sort.length > 0) {
          this.pageConfig = res;
          // if(this.versionType.indexOf('北海')>=0){
          //   this.pageConfig.sort.forEach(item=>{
          //     if(item.showName=='被限制人'){ item.showName = '被执行人' }
          //     if(item.showName=='限制人'){item.showName = '执行人'}
          //     if(item.showName=='将登限制权'){item.showName = '执行内容'}
          //   })
          // }
          this.configName = this.$bit.returnConfigNameFn(this.pageConfig, this.ywdy.hddy);
          //添加北海展示修改

          if (callback) {
            callback();
          }
        } else {
          await this.$loading.hide();
          await this.$confirm('未获取到页面配置信息', [
            {
              text: '知道了'
            }
          ]);
        }
      });
    },
    //根据业务编号获取是否同意
    async getRightHolderConfirmData(callback) {
      if (this.ywbh) {
        await this.$api
          .getRightHolderConfirmData({ ywbh: `${this.ywbh}` })
          .then(async res => {
            //工作人员
            this.isStaff = this.$bit.isStaffFn(this.data, this.ywdy.hddy);
            if (this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.modulesData, this.ywdy.hddy) == '是') {
              if (this.$bit.returnQLRLenFn(this.modulesData, this.ywdy.hddy).jdLen > 0) {
                //延安 抵押权 将登 显示银行法定委托代理
                if (this.versionType.indexOf('延安') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动' && this.grInfo.dwinfo.dwlb == '银行' && this.ywdy.hddy.hdczqllb == '抵押权' && this.ywdy.hddy.llywmc.indexOf('注销') == -1) {
                  let hasJDFDDLR = false;
                  let hasJDSTDLR = false;
                  this.modulesData.jd_gr.forEach(val => {
                    if ((val.grlb && val.grlb.indexOf('法定代理') != -1) || (val.js && val.js.indexOf('法定代理') != -1)) {
                      hasJDFDDLR = true;
                    }
                    if ((val.grlb && val.grlb.indexOf('委托代理') != -1) || (val.js && val.js.indexOf('委托代理') != -1)) {
                      hasJDSTDLR = true;
                    }
                  })
                  if (this.modulesData.zjr && this.modulesData.zjr.length > 0) {
                    this.modulesData.zjr.forEach(val => {
                      if (val.zjrlb == '将登代理人' && ((val.grlb && val.grlb.indexOf('法定代理') != -1) || (val.js && val.js.indexOf('法定代理') != -1))) {
                        hasJDFDDLR = true;
                      }
                      if (val.zjrlb == '将登代理人' && ((val.grlb && val.grlb.indexOf('受托代理') != -1) || (val.js && val.js.indexOf('受托代理') != -1))) {
                        hasJDSTDLR = true;
                      }
                    })
                  }
                  if (!hasJDFDDLR) {
                    await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
                      if (!res.fddbr) { res.fddbr = {} }
                      this.modulesData.zjr.push({
                        dwlb: res.dwlb,
                        dwqch: res.dwqch,
                        dwxh: res.dwxh,
                        grqch: res.fddbr.grqch,
                        grxh: res.fddbr.grxh,
                        zjhm: res.fddbr.zjhm,
                        zjlb: res.fddbr.zjlb,
                        zjrlb: '将登代理人',
                        qllb: '抵押权',
                        grlb: '抵押权人法定代理',
                        lxdh: res.fddbr.lxdh,
                        wxno: '',
                        sfyx: '1'
                      })
                    })
                  }
                  if (!hasJDSTDLR) {
                    this.modulesData.zjr.push({
                      dwlb: this.grInfo.dwinfo.dwlb,
                      dwqch: this.grInfo.dwinfo.dwqch,
                      dwxh: this.grInfo.dwinfo.dwxh,
                      grqch: this.grInfo.grqch,
                      grxh: this.grInfo.grxh,
                      zjhm: this.grInfo.zjhm,
                      zjlb: this.grInfo.zjlb,
                      zjrlb: '将登代理人',
                      qllb: '抵押权',
                      grlb: '抵押权人受托代理',
                      lxdh: this.grInfo.lxdh,
                      wxno: '',
                      sfyx: '1'
                    })
                  }
                }
              } else if (this.$bit.returnQLRLenFn(this.modulesData, this.ywdy.hddy).jdLen == 0) {
                if (this.ywdy.hddy.hdczqllb == '限制权') {
                  if (this.versionType.indexOf('北海') < 0) {
                    this.modulesData = this.$bit.addJDGRFn(this.modulesData, this.ywdy.hddy);
                  } else {
                    this.modulesData = this.$bit.addJDGRFn(this.modulesData, this.ywdy.hddy, {});
                  }
                } else {
									if(this.versionType.indexOf('延安') >= 0&&this.ywdy.hddy.hdczqllb == '抵押权'){
										this.modulesData = this.$bit.addJDGRFn(this.modulesData, this.ywdy.hddy);
									}else{
										this.modulesData = this.$bit.addJDGRFn(this.modulesData, this.ywdy.hddy, {});
									}
                }
              }

              if (this.ywdy.hddy.hdczqllb == '所有权' && this.modulesData.jd_ql.syq.length == 0) {
                this.modulesData = this.$bit.addJDQLFn(this.modulesData, this.ywdy.hddy, {});
              } else if (this.ywdy.hddy.hdczqllb == '抵押权' && this.modulesData.jd_ql.dyq.length == 0) {
                this.modulesData = this.$bit.addJDQLFn(this.modulesData, this.ywdy.hddy, {});
                if (this.versionType.indexOf('延安') >= 0 && this.ywdy.hddy.sjywmc == '存量房抵押') {
                  this.modulesData.jd_gr.forEach(item=>{
                    if(item.qllb=='抵押权'&&(item.dyxxsz==null||item.dyxxsz==undefined)){
                      item.dyxxsz = []
                    }
                  })
                }
              } else if (this.ywdy.hddy.hdczqllb == '用益权' && this.modulesData.jd_ql.yyq.length == 0) {
                this.modulesData = this.$bit.addJDQLFn(this.modulesData, this.ywdy.hddy, {});
              } else if (this.ywdy.hddy.hdczqllb == '限制权' && this.modulesData.jd_ql.xzq.length == 0) {
                if (this.ywdy.hddy.hdczqllb == '限制权') {
                  this.modulesData = this.$bit.addJDQLFn(this.modulesData, this.ywdy.hddy);
                } else {
                  this.modulesData = this.$bit.addJDQLFn(this.modulesData, this.ywdy.hddy, {});
                }
              }
              this.modulesData = this.$bit.initKDXXFn(this.modulesData);
              this.modulesData = this.$bit.initSQZXRFn(this.modulesData, this.ywdy.hddy);
            }
            //20220808 延安双预告买卖默认显示代理人
            if (this.versionType.indexOf('延安') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动' && this.ywdy.hddy.sjywmc.indexOf('期房买卖抵(买卖)') != -1 && this.ywdy.hddy.hdczqllb == '所有权' && this.ywdy.hddy.llywmc.indexOf('注销') == -1) {
              let hasYDFDDLR = false;
              let hasYDSTDLR = false;
              let hasJDFDDLR = false;
              let hasJDSTDLR = false;
              this.modulesData.yd_gr.forEach(val => {
                if ((val.grlb && val.grlb.indexOf('法定代理') != -1) || (val.js && val.js.indexOf('法定代理') != -1)) {
                  hasYDFDDLR = true;
                }
                if ((val.grlb && val.grlb.indexOf('受托代理') != -1) || (val.js && val.js.indexOf('受托代理') != -1)) {
                  hasYDSTDLR = true;
                }
              })
              this.modulesData.jd_gr.forEach(val => {
                if ((val.grlb && val.grlb.indexOf('法定代理') != -1) || (val.js && val.js.indexOf('法定代理') != -1)) {
                  hasJDFDDLR = true;
                }
                if ((val.grlb && val.grlb.indexOf('受托代理') != -1) || (val.js && val.js.indexOf('受托代理') != -1)) {
                  hasJDSTDLR = true;
                }
              })
              if (this.modulesData.zjr && this.modulesData.zjr.length > 0) {
                this.modulesData.zjr.forEach(val => {
                  if (val.zjrlb == '已登代理人' && ((val.grlb && val.grlb.indexOf('法定代理') != -1) || (val.js && val.js.indexOf('法定代理') != -1))) {
                    hasYDFDDLR = true;
                  }
                  if (val.zjrlb == '已登代理人' && ((val.grlb && val.grlb.indexOf('受托代理') != -1) || (val.js && val.js.indexOf('受托代理') != -1))) {
                    hasYDSTDLR = true;
                  }
                  if (val.zjrlb == '将登代理人' && ((val.grlb && val.grlb.indexOf('法定代理') != -1) || (val.js && val.js.indexOf('法定代理') != -1))) {
                    hasJDFDDLR = true;
                  }
                  if (val.zjrlb == '将登代理人' && ((val.grlb && val.grlb.indexOf('受托代理') != -1) || (val.js && val.js.indexOf('受托代理') != -1))) {
                    hasJDSTDLR = true;
                  }
                })
              }
              console.log(852357888888, hasYDFDDLR, hasYDSTDLR, hasJDFDDLR, hasJDSTDLR)
              if (!hasYDFDDLR) {
                let dwqch = (this.modulesData.yd_gr.filter(val => { return val.qllb === '所有权' }))[0].grqch;
                let zjhm = (this.modulesData.yd_gr.filter(val => { return val.qllb === '所有权' }))[0].zjhm;
                await this.$api.getDwInfo({ dwqch: dwqch, zjhm: zjhm }, { errorHandle: false }).then(res => {
                  if (!res.fddbr) { res.fddbr = {} }
                  this.modulesData.zjr.push({
                    dwlb: res.dwlb,
                    dwqch: res.dwqch,
                    dwxh: res.dwxh,
                    grqch: res.fddbr.grqch,
                    grxh: res.fddbr.grxh,
                    zjhm: res.fddbr.zjhm,
                    zjlb: res.fddbr.zjlb,
                    zjrlb: '已登代理人',
                    qllb: '所有权',
                    grlb: '出让方法定代理',
                    lxdh: res.fddbr.lxdh,
                    wxno: '',
                    sfyx: '1'
                  })


                })
              }
              if (!hasYDSTDLR) {
                this.modulesData.zjr.push({
                  dwlb: '',
                  dwqch: '',
                  dwxh: '',
                  grqch: '',
                  grxh: '',
                  zjhm: '',
                  zjlb: '居民身份证',
                  zjrlb: '已登代理人',
                  qllb: this.ywdy.hddy.hdczqllb,
                  grlb: '出让方受托代理',
                  lxdh: '',
                  wxno: '',
                  sfyx: '1'
                })
              }
              if (!hasJDSTDLR) {
                this.modulesData.zjr.push({
                  dwlb: '',
                  dwqch: '',
                  dwxh: '',
                  grqch: '',
                  grxh: '',
                  zjhm: '',
                  zjlb: '居民身份证',
                  zjrlb: '将登代理人',
                  qllb: this.ywdy.hddy.hdczqllb,
                  grlb: '受让方受托代理',
                  lxdh: '',
                  wxno: '',
                  sfyx: '1'
                })
              }
            }
            this.confirmData = this.$bit.confirmDataFn(res, this.modulesData, this.ywdy.hddy);
            //北海添加权利和人的对应修改
            if (this.versionType.indexOf('北海') >= 0 && this.ywdy.hddy.sjywmc == '期房限制备案新建'){
              this.qlchange('query')
            }
            if (this.ywdy.hddy.sjywmc == '现房限制新建'){
              this.qlchange('query')
            }
            if (callback) {
              callback();
            }
          })
          .catch(async err => {
            await this.$loading.hide();
          });
      } else {
        await this.$confirm('缺少业务编号', [
          {
            text: '知道了'
          }
        ]);
      }
    },
    //获取业务详情
    async getDetailDataFn(callback) {
      await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res => {
        this.modulesData = await this.$bit.modulesDataFn(res);
        console.log(899788,this.modulesData)
        
        
        if (this.grInfo.dwinfo.dwlb == '银行' && this.ywdy.hddy.hdczqllb == '抵押权' && this.ywdy.hddy.llywmc.indexOf('注销') == -1) {
          if (this.$bit.returnQLRLenFn(this.modulesData, this.ywdy.hddy).jdLen == 0) {
            this.modulesData = this.$bit.addJDGRFn(this.modulesData, this.ywdy.hddy);
            this.modulesData = this.$bit.addJDQLFn(this.modulesData, this.ywdy.hddy, this.grInfo);
          }
        }
        this.isFQR = this.$bit.isFQRFn(res, this.ywdy.hddy);
        //这里请求一下楼盘表的数据
        if ((this.versionType.indexOf('北海') >= 0 && (this.ywdy.hddy.sjywmc == '期房限制备案新建'||this.ywdy.hddy.sjywmc=='期房限制备案注销'))||
             this.ywdy.hddy.sjywmc == '现房限制新建'||
             this.ywdy.hddy.sjywmc == '现房限制注销') {
          let searcharr = []
          this.xzhlist = []
          this.modulesData.yd_f.zhlist.forEach(zh => {
            let obh = {
              xmmc: this.modulesData.yd_f.zhlist[0].xmmc,
              xq: this.modulesData.yd_f.zhlist[0].xq,
              xqyh: this.modulesData.yd_f.zhlist[0].xqyh,
              lh: zh.lh,
              ywxh: this.ywxh,
              grqch: this.modulesData.yd_gr[0].grqch,
              zhdjdydm: zh.xqyh + zh.lh,
              zjhm:this.modulesData.yd_gr[0].zjhm,
              jzhwzht:2
            }
            if( this.ywdy.hddy.sjywmc.indexOf('现房')>=0){
              obh.jzhwzht = 3
            }
            let obj = { zl: zh.zl }
            this.xzhlist.push(obj)
            searcharr.push(this.$http.post("/businesslpb/getlpb", { ...obh }))
          })
          this.$loading.show()
          let fwxx = await Promise.all([...searcharr])
          
          try{
            this.xzhlist.forEach((item, index) => {
              item.hlist = fwxx[index].lpb
            })
            this.xzhlist.forEach((zh, index) => {
              this.modulesData.yd_f.zhlist[index].hlist.forEach(item => {
                zh.hlist.forEach(f => {
                  if (f.fbm == item.fbm) {
                    this.hCountNo = this.hCountNo + 1
                    f.sfyx = '1'
                  }
                })
              })
            })
          }catch(e){
            this.xzhlist = []
          }
          
         
          //限制新建修改
          
        }

        
        if(this.modulesData.hd.hdwzh == '首活动'&&this.versionType.indexOf('延安')>=0 && this.grInfo.dwinfo.dwlb.indexOf('公积金中心')>=0&&this.ywdy.hddy.sjywmc.indexOf('期房买卖抵(抵押)')>=0){
          this.$http.post('/spfzjjg/gjjGetDkxx',{ywbh:this.ywbh}).then(res=>{
            let data = JSON.parse(res)
            if(this.modulesData.jd_ql.dyq&&this.modulesData.jd_ql.dyq.length==1){
              this.modulesData.jd_ql.dyq[0].qlqsrq =  data.DKKSSJ 
              this.modulesData.jd_ql.dyq[0].qljsrq =  data.DKJSSJ
              this.modulesData.jd_ql.dyq[0].cjjg =  data.ZZQSE
              this.modulesData.jd_ql.dyq[0].pgjg =  data.DYWJZ 
              this.modulesData.jd_ql.dyq[0].dklb = '公积金贷款'
            }
          })
        }
        //延安存量房数据格式转换
        if (!this.showql) {
          this.modulesData.jd_gr.forEach(jd => {
            this.modulesData.jd_ql.syq.forEach(syq => {
              if (syq.grqch == jd.grqch && syq.zjhm == jd.zjhm) {
                jd.ql_gyqk = syq.gyqk
                jd.ql_gyfe = syq.gyfe
              }
            })
          })
        }
        //延安存量房抵押数据格式转换
        if (this.qlhb) {
          this.yananQuery()
        }
        
        //延安添加信息展示
        
      });
      if (callback) {
        callback();
      }
    },
    //重新加载输出
    async reloadHtFn(hideLoad) {
      if (hideLoad == void 0) {
        hideLoad = false;
      }
      this.htyl = [];
      let dqwqlb = this.ywdy.hddy.hdczqllb;
      let ydjd = '已登将登';
      let sfkbj = this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动' ? 1 : 0;
      //莫可衡20220517-003,获取监管子账户后，合同的所有内容都不允许进行更改；
      if (this.versionType.indexOf('北海') != -1 && this.modulesData.zjjg && this.modulesData.zjjg.jgzzh != "") {
        sfkbj = 0;
      }
      await this.$loading.show();
      await this.$api
        .queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb, ydjd, sfkbj })
        .then(async res => {
          updateExportYb(this.ywbh, 'justht');
          if (res.htyl) {
            this.htyl = res.htyl ? res.htyl : [];
          }
          if (this.tabArr.length > 0) {
            let nowTab = this.tab;
            await this.$loading.show();
            let count = 1;
            let timer = setInterval(async () => {
              await this.$loading.show();
              count++;
              if (`${this.tabArr[count - 1]}` && `${this.tabArr[count - 1]}`.indexOf('htyl') !== -1) {
                this.tab = `${this.tabArr[count - 1]}`;
                console.log(`${this.tabArr[count - 1]}`);
              }
              if (count == this.tabArr.length + 1) {
                this.tab = nowTab;
              }
              if (count > this.tabArr.length + 2) {
                clearInterval(timer);
                this.hiddenLoadFn(false);
                if (!hideLoad) {
                  await this.$loading.hide();
                }
              }
            }, 0);
          }
        })
        .catch(async err => {
          await this.$loading.hide();
        });
    },
    //根据ywbh获取合同
    async getHtFn(callback) {
      this.htwh = [];
      this.htyl = [];
      let dqwqlb = this.ywdy.hddy.hdczqllb;
      let ydjd = '已登将登';
      let sfkbj = this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动' && this.$route.query.type !== 'revoke' ? 1 : 0;
      //莫可衡20220517-003,获取监管子账户后，合同的所有内容都不允许进行更改；
      if (this.versionType.indexOf('北海') != -1 && this.modulesData.zjjg && this.modulesData.zjjg.jgzzh != "" && this.ywdy.hddy.sjywmc.indexOf('租赁备案') ==-1) {
        sfkbj = 0;
      }
      await this.$api
        .queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb, ydjd, sfkbj })
        .then(async res => {
          if (res.htwh) {
            this.htwh = res.htwh ? res.htwh : [];
          }
          if (res.htyl) {
            this.htyl = res.htyl ? res.htyl : [];
          }
          if (callback) {
            callback();
          }
        })
        .catch(async err => {
          await this.$loading.hide();
        });
    },
    //获取资料上传列表
    async getZjlbFn(callback) {
      this.zjlbData = [];
      await this.$api
        .getZjList({ ywbh: `${this.ywbh}` })
        .then(async res => {
          this.zjlbData = res.total;
          //添加北海附件方法
          if (this.versionType.indexOf('北海') >= 0) {
            this.fileInfo = res.total
            if (!(this.modulesData.zjjg && this.modulesData.zjjg.jgxx && this.modulesData.zjjg.jgxx.cjjg)) {
              this.zjlbData = this.zjlbData.filter(item => {
                return item.wjmc != '出卖人银行卡' && item.wjmc != '买受人银行卡'
              })
            }
            if(this.modulesData.hd.ywxlxh=='802062'||this.modulesData.hd.ywxlxh=='802068'){
              this.zjlbData = this.zjlbData.filter(item => {
                return item.wjmc == '来文材料'
              })
            }
          }
          if (callback) {
            callback();
          } else {
            await this.$loading.hide();
          }
        })
        .catch(async err => {
          await this.$loading.hide();
        });
    },
    //业务细类change
    async ywxlChangeFn(e) {
      if (!this.isLoad && this.ywbh) {
        //北海限制新建需要校验 限制人是否完整
        if (this.versionType.indexOf('北海') >= 0 && this.ywdy.hddy.sjywmc == '期房限制备案新建') {
          return false
        }
        console.log('业务细类change');
        await this.$loading.show();
        this.hiddenLoadFn(true);
        this.isLoad = true;
        this.tabArr = [];
        //切换业务细类后重新保存并获取证件列表
        this.modulesData.ywbh = this.ywbh;
        this.modulesData = this.dealJDRQFn();
        await this.$api
          .saveData(this.modulesData)
          .then(async res1 => {
            this.ywbh = res1;
            //获取合同
            await this.getPageConfigFn(async () => {
              await this.getDetailDataFn(async () => {
                await this.getRightHolderConfirmData(async () => {
                  await this.getHtFn(async () => {
                    await this.getZjlbFn(async () => {
                      this.btnTypeFn();
                    });
                  });
                });
              });
            }, e);
          })
          .catch(async err => {
            this.isLoad = false;
            await this.$loading.hide();
            await this.$router.go(-1)
          });
      }
    },
    //按钮判断
    async btnTypeFn() {
      //工作人员发起 无分享
      this.btnType = {};
      //盐城买卖抵暂无抵押
			//银行发起有20230706
      let isCA = ((this.versionType.indexOf('盐城') == -1||(this.versionType.indexOf('盐城') != -1&&this.grInfo.dwinfo.dwlb==='银行')) && this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案' && this.modulesData.sfcjdyyw == '是') ? true : false;
      console.log('同意状态:', this.confirmData);

      if (this.confirmData.isFQR == '是') {
        if (this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
          if (isCA) {
            //目前串案 就只有买卖抵 买方分享二维码给银行
            console.log('1');
            this.btnType = {
              tip: `请确认以上信息,如实无误!`,
              btns: [
                {
                  str: `保存`,
                  color: '#FF9652',
                  fn: async () => {
                    await this.$loading.show();
                    await this.saveDataFn();
                    //处理将登人与将登权
                    if (!this.showql) {
                      this.yananSave()
                    } else {
                      this.modulesData = this.dealJDRQFn();
                    }
                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                      //更新输出
                      await this.reloadHtFn();
                      //更新合同
                      this.tabArr.forEach(val => {
                        if (val.indexOf('tab_htwh') != -1) {
                          if (this.$refs[val][0].init) {
                            this.$refs[val][0].init();
                          }
                        }
                      });
                      await this.getRightHolderConfirmData(async () => {
                        await this.$loading.hide();
                        await this.$message.success('保存成功!');
                      });
                    });
                  }
                },
                {
                  str: `下一步`,
                  color: '#FF9652',
                  fn: async () => {
                    //判断有误合同、询问笔录信息等 没有则不提示
                    if (this.htwh.length > 0 || this.htyl.length > 0) {
                      await this.$confirm(`${(this.ywdy.hddy.sjywmc.indexOf('房屋租赁备案') != -1||this.ywdy.hddy.sjywmc.indexOf('居住权登记') != -1)?'合同信息是否已经准确无误?':'合同、询问笔录信息是否已经准确无误?'}`, [
                        {
                          text: '否'
                        },
                        {
                          text: '是',
                          onPress: async () => {
                            if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                              await this.$loading.show();
                              await this.saveDataFn();
                              if (!this.showql) {
                                this.yananSave()
                              }
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                if (this.versionType.indexOf('盐城') >= 0) {
                                  //更新输出
                                  await this.reloadHtFn(true)
                                  //更新合同
                                  this.tabArr.forEach(val => {
                                    if (val.indexOf('tab_htwh') != -1) {
                                      if (this.$refs[val][0].init) {
                                        this.$refs[val][0].init()
                                      }
                                    }
                                  });
                                }
                                console.log('提交先更新合同', 222222);
                                if (this.versionType.indexOf('盐城') < 0) {
                                  await updateWdTb(this.ywbh); //更新輸出
                                }
                                //签名判断
                                await this.verifySignatureFn(async () => {
                                  await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                                    if ((this.ywdy.hddy.llywmc.indexOf('期房') != -1 || this.ywdy.hddy.llywmc.indexOf('现房') != -1 || this.ywdy.hddy.llywmc.indexOf('存量房') != -1) && (this.ywdy.hddy.hdczqllb == '所有权' || this.ywdy.hddy.hdczqllb == '抵押权' || this.ywdy.hddy.hdczqllb == '用益权' || this.ywdy.hddy.hdczqllb == '限制权')) {
                                      await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
                                        console.log('下手信息:', res);
                                        await this.$loading.hide();
                                        if (res.ywbh && res.ywxh) {
                                          await this.$confirm('提交成功!', [{
                                            text: '知道了', onPress: async () => {
                                              await this.$bit.router.replace('/detail_staff', { ywbh: res.ywbh, ywxh: res.ywxh });
                                            }
                                          }
                                          ]);
                                        } else {
                                          await this.$bit.router.replace('/list_history');
                                        }
                                      })
                                    } else {
                                      await this.$loading.hide();
                                      await this.$confirm('提交成功!', [
                                        {
                                          text: '知道了',
                                          onPress: async () => {
                                            await this.$bit.router.replace('/list_history');
                                          }
                                        }
                                      ]);
                                    }
                                  });
                                });
                              });
                            }
                          }
                        }
                      ]);
                    } else {
                      if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                        await this.$loading.show();
                        await this.saveDataFn();
                        await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                          //更新输出
                          await this.reloadHtFn(true);
                          //更新合同
                          this.tabArr.forEach(val => {
                            if (val.indexOf('tab_htwh') != -1) {
                              if (this.$refs[val][0].init) {
                                this.$refs[val][0].init();
                              }
                            }
                          });
                          //签名判断
                          await this.verifySignatureFn(async () => {
                            await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                              await this.$loading.hide();
                              await this.$confirm('提交成功!', [
                                {
                                  text: '知道了',
                                  onPress: async () => {
                                    await this.$bit.router.replace('/list_history');
                                  }
                                }
                              ]);
                            });
                          });
                        });
                      }
                    }
                  }
                }
              ]
            };
          } else {
            console.log('2');
            this.btnType = {
              tip: `请确认以上信息,如实无误!`,
              btns: [
                {
                  str: `保存`,
                  color: '#FF9652',
                  fn: async () => {
                    await this.$loading.show();
                    await this.saveDataFn();
                    //处理将登人与将登权
                    if (!this.showql) {
                      this.yananSave()
                    } else {
                      this.modulesData = this.dealJDRQFn();
                    }
                    //处理合并抵押权
                    if (this.qlhb) {
                      this.qlinfoSave()
                    }
                    //处理限制新建业务详情房子修改
                    await this.hinfochange()
                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                      //更新输出
                      await this.reloadHtFn();
                      //更新合同
                      this.tabArr.forEach(val => {
                        if (val.indexOf('tab_htwh') != -1) {
                          if (this.$refs[val][0].init) {
                            this.$refs[val][0].init();
                          }
                        }
                      });
                      await this.getRightHolderConfirmData(async () => {
                        await this.$loading.hide();
                        await this.$message.success('保存成功!');
                      });
                    });
                  }
                },
                {
                  str: `提交管理部门审核`,
                  color: '#FF9652',
                  fn: async () => {
                    //判断有误合同、询问笔录信息等 没有则不提示
                    if (this.htwh.length > 0 || this.htyl.length > 0) {
                      await this.$confirm(`${(this.ywdy.hddy.sjywmc.indexOf('房屋租赁备案') != -1||this.ywdy.hddy.sjywmc.indexOf('居住权登记') != -1)?'合同信息是否已经准确无误?':'合同、询问笔录信息是否已经准确无误?'}`, [
                        {
                          text: '否'
                        },
                        {
                          text: '是',
                          onPress: async () => {
                            if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                              await this.$loading.show();
                              await this.saveDataFn();
                              if (!this.showql) {
                                this.yananSave()
                              }
                              if (this.qlhb) {
                                this.qlinfoSave()
                              }
                              //处理限制新建业务详情房子修改
                              await this.hinfochange()
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                /* if (this.versionType.indexOf('盐城') >= 0) {
                                  //更新输出
                                  await this.reloadHtFn(true)
                                  //更新合同
                                  this.tabArr.forEach(val => {
                                    if (val.indexOf('tab_htwh') != -1) {
                                      if (this.$refs[val][0].init) {
                                        this.$refs[val][0].init()
                                      }
                                    }
                                  });
                                } */
                                console.log('提交先更新合同', 222222);
                                await updateWdTb(this.ywbh); //更新輸出
                                //签名判断
                                await this.verifySignatureFn(async () => {
                                  await this.$loading.show();
                                  await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                                    await this.$loading.hide();
                                    await this.$confirm('提交成功!', [
                                      {
                                        text: '知道了',
                                        onPress: async () => {
                                          await this.$bit.router.replace('/list_history');
                                        }
                                      }
                                    ]);
                                  });
                                });
                              });
                              //await updateContractContentTb(this.ywbh,'justsqb');//更新輸出
                            }
                          }
                        }
                      ]);
                    } else {
                      if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                        await this.$loading.show();
                        await this.saveDataFn();
                        //处理限制新建业务详情房子修改
                        await this.hinfochange()
                        await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                          if (this.versionType.indexOf('盐城') >= 0) {
                            //更新输出
                            await this.reloadHtFn(true)
                            //更新合同
                            this.tabArr.forEach(val => {
                              if (val.indexOf('tab_htwh') != -1) {
                                if (this.$refs[val][0].init) {
                                  this.$refs[val][0].init()
                                }
                              }
                            });
                          }
                          //延安需要添加权力合并保存
                          if (this.qlhb) {
                            this.qlinfoSave()
                          }
                          console.log('提交先更新合同', 222222);
                          if (this.versionType.indexOf('盐城') < 0) {
                            await updateWdTb(this.ywbh); //更新輸出
                          }
                          //签名判断
                          await this.verifySignatureFn(async () => {
                            await this.$loading.hide();
                            await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                              await this.$loading.hide();
                              await this.$confirm('提交成功!', [
                                {
                                  text: '知道了',
                                  onPress: async () => {
                                    await this.$bit.router.replace('/list_history');
                                  }
                                }
                              ]);
                            });
                          });
                        });
                        //await updateContractContentTb(this.ywbh,'justsqb');//更新輸出
                      }
                    }
                  }
                }
              ]
            };
          }
        }
        //串案提示
        if (isCA && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh != '首活动') {
          this.btnType = {
            tip: '请买方继续完成抵押业务!',
            btns: []
          };
        }
      } else if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
        if (this.confirmData.jdQlrLen > 0) {
          this.btnType = {
            tip: `请确认以上信息,如实无误!`,
            btns: [
              {
                str: `保存`,
                color: '#FF9652',
                fn: async () => {
                  await this.saveDataFn();
                  //处理将登人与将登权
                  if (!this.showql) {
                    this.yananSave()
                  } else {
                    this.modulesData = this.dealJDRQFn();
                  }
                  await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                    //更新输出
                    await this.reloadHtFn();
                    //更新合同
                    this.tabArr.forEach(val => {
                      if (val.indexOf('tab_htwh') != -1) {
                        if (this.$refs[val][0].init) {
                          this.$refs[val][0].init();
                        }
                      }
                    });
                    await this.getRightHolderConfirmData(async () => {
                      await this.$loading.hide();
                      await this.$message.success('保存成功!');
                    });
                  });
                }
              }]
          };
        } else {
          this.btnType = {
            tip: `将登加入后,才能录入!`,
            btns: []
          };
        }

      }

      //20220811 买卖抵 买卖不在申请步骤时，查询是否有抵押业务 若无则显示按钮“生成抵押业务”
      if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1 && this.ywdy.hddy.hdmc != '申请' && this.modulesData.hd.hdmc != '申请') {
        await this.$http.post('/v1/business/queryCanCreateDyywByMmywbh', { ywbh: this.ywbh }, { bitload: false, errorHandle: false }).then(async res => {
          if (res.canCreateDy && res.canCreateDy === true) {
            this.btnType = {
              tip: `请确认以上信息,如实无误!`,
              btns: [
                {
                  str: `生成抵押业务`,
                  color: '#FF9652',
                  fn: async () => {
                    await this.$loading.show();
                    await this.$http.post('/v1/business/createDyywByMmywbh', { ywbh: this.ywbh }, { bitload: false }).then(async res => {
                      this.btnType = { tip: '', btns: [] }
                      await this.$loading.hide();
                      await this.$message.success('抵押业务创建成功');
                      if (res.ywbh && res.ywxh) {
                        await this.$bit.router.replace('/detail_staff', { ywbh: res.ywbh, ywxh: res.ywxh });
                      } else {
                        await this.$bit.router.replace('/list_history');
                      }
                    })
                  }
                }]
            };
          }
        })
      }

      //判断北海的网签业务是否存在有效的注销业务
      if ((this.ywdy.hddy.sjywmc == '存量房买卖抵(买卖)' || this.ywdy.hddy.sjywmc == '存量房转移（买卖）') && this.versionType.indexOf('北海') >= 0 && !this.sfzx) {
        this.btnType.btns =
          [
            {
              str: `存在注销业务`,
              color: '#FF9652',
              fn: async () => {
                this.$message.error('该业务已发起网签注销业务,无法继续办理网签!')
              }
            }
          ]
      }

      //邢台可以在详情页面提交和回退业务
      if (this.grInfo.dwinfo.dwlb =='住建/房管'&&(this.ywdy.hddy.sjywmc == '期房买卖' || this.ywdy.hddy.sjywmc == '期房买卖抵') && this.versionType.indexOf('邢台') >= 0 ) {
        this.btnType.btns =
          [
            {
              str: `回退`,
              color: '#FF9652',
              fn: async () => {
                this.submitDio = true
              }
            },
            {
              str: `${this.modulesData.hd.hdmc}`,
              color: '#FF9652',
              fn: async () => {
                this.submitDio = true
              }
            }
          ]
      }

      //邢台业务补录可以直接提交
      if(this.versionType.indexOf('邢台')>=0&&this.modulesData.hd.xtywbl&&this.modulesData.hd.xtywbl == '业务补录'){
          this.btnType.btns =[{
            str: `提交管理部门审核`,
            color: '#FF9652',
            fn: async () => {
              await this.$loading.show();
              //更新輸出
              await updateWdTb(this.ywbh);
              await this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res4 => {
                await this.$loading.hide();
                await this.$confirm('提交成功!', [{
                  text: '知道了', onPress: async () => {
                    await this.$bit.router.replace('/list_history');
                  }
                }
                ]);
              })
                 
            }
          }]
      }
      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
        let noticeHeight = this.$refs.notice && this.$refs.notice.$el.scrollHeight ? this.$refs.notice.$el.scrollHeight : 0;
        console.log(8888, noticeHeight, this.$refs.notice);
        this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight + 60 + noticeHeight}px)`;
        this.loadOnceFn();
      }, 0);
      this.$loading.hide();
    },

    //表单验证
    formValidateFn(validate) {
      if (validate == void 0) {
        validate = false;
      }
      if (validate) {
        return validate;
      } else {
        let returnValidate = true;
        let falseTab = null;
        if (this.tabArr.length > 0) {
          this.tabArr.forEach(val => {
            if (this.$refs[val] && this.$refs[val].validate) {
              if (!this.$refs[val].validate()) {
                falseTab = falseTab ? falseTab : val;
                returnValidate = false;
              }
            }
            if (this.$refs[val] && this.$refs[val][0] && this.$refs[val][0].validate) {
              if (!this.$refs[val][0].validate()) {
                falseTab = falseTab ? falseTab : val;
                returnValidate = false;
              }
            }
          });
        }
        if (falseTab && !returnValidate && !validate) {
          this.tab = falseTab;
        }
        console.log('表单验证：', returnValidate);
        return returnValidate;
      }
    },
    //初始化先加载一次
    async loadOnceFn() {
      if (this.tabArr.length > 0) {
        await this.$loading.show();
        let count = 1;
        this.hiddenLoadFn(true);
        let timer = setInterval(async () => {
          await this.$loading.show();
          count++;
          this.tab = `${this.tabArr[count - 1]}`;
          console.log(`${this.tabArr[count - 1]}`);
          if (count == this.tabArr.length + 1) {
            this.tab = `${this.tabArr[0]}`;
          }
          if (count > this.tabArr.length + 2) {
            clearInterval(timer);
            this.hiddenLoadFn(false);
            //10-19电子签名签章调用
            this.$bit.kaiqiDianZi(this.ywbh, this.ywdy)
            await this.$loading.hide();
            this.firstLoad = false;
          }
        }, 150);
      } else {
        this.hiddenLoadFn(false);
        this.firstLoad = false;
      }
    },
    //将录入的家庭成员保存到 modulesData 并保存合同
    async saveDataFn() {
      Object.keys(this.$refs).forEach(async key => {
        if (this.$refs[key]) {
          if (this.$refs[key].dealJtcyFn) {
            await this.$refs[key].dealJtcyFn();
          }
          if (this.$refs[key].saveHtNolog) {
            await this.$refs[key].saveHtNolog();
            await this.$loading.show();
          }
        }
        if (this.$refs[key] && this.$refs[key][0]) {
          if (this.$refs[key][0].dealJtcyFn) {
            await this.$refs[key][0].dealJtcyFn();
          }
          if (this.$refs[key][0].saveHtNolog) {
            await this.$refs[key][0].saveHtNolog();
            await this.$loading.show();
          }
        }
      });
    },
    //处理将登人与将登权
    dealJDRQFn() {
      let modulesData = this.modulesData;
      modulesData.jd_gr.forEach((gr, index_gr) => {
        if (gr.qllb == this.ywdy.hddy.hdczqllb && (gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '被限制方')) {
          if (!gr.grqch || !gr.zjhm) {
            modulesData.jd_gr.splice(index_gr, 1);
          } else {
            if (gr.qllb == '所有权') {
              let qlExist = false;
              modulesData.jd_ql.syq.forEach((ql, index_ql) => {
                if (!ql.grqch || !ql.zjhm) {
                  modulesData.jd_ql.syq.splice(index_ql, 1);
                } else if (ql.grqch == gr.grqch && ql.zjhm == gr.zjhm) {
                  qlExist = true;
                }
              });
              if (!qlExist && gr.grqch && gr.zjhm) {
                modulesData = this.$bit.addJDQLFn(modulesData, this.ywdy.hddy, gr);
              }
            } else if (gr.qllb == '抵押权') {
              let qlExist = false;
              modulesData.jd_ql.dyq.forEach((ql, index_ql) => {
                if (!ql.grqch || !ql.zjhm) {
                  modulesData.jd_ql.dyq.splice(index_ql, 1);
                } else if (ql.grqch == gr.grqch && ql.zjhm == gr.zjhm) {
                  qlExist = true;
                }
              });
              if (!qlExist && gr.grqch && gr.zjhm) {
                modulesData = this.$bit.addJDQLFn(modulesData, this.ywdy.hddy, gr);
              }
            } else if (gr.qllb == '用益权') {
              let qlExist = false;
              modulesData.jd_ql.yyq.forEach((ql, index_ql) => {
                if (!ql.grqch || !ql.zjhm) {
                  modulesData.jd_ql.yyq.splice(index_ql, 1);
                } else if (ql.grqch == gr.grqch && ql.zjhm == gr.zjhm) {
                  qlExist = true;
                }
              });
              if (!qlExist && gr.grqch && gr.zjhm) {
                modulesData = this.$bit.addJDQLFn(modulesData, this.ywdy.hddy, gr);
              }
            } else if (gr.qllb == '限制权') {
              let qlExist = false;
              modulesData.jd_ql.xzq.forEach((ql, index_ql) => {
                if (!ql.grqch || !ql.zjhm) {
                  modulesData.jd_ql.xzq.splice(index_ql, 1);
                } else if (ql.grqch == gr.grqch && ql.zjhm == gr.zjhm) {
                  qlExist = true;
                }
              });
              if (!qlExist && gr.grqch && gr.zjhm) {
                modulesData = this.$bit.addJDQLFn(modulesData, this.ywdy.hddy, gr);
              }
            }
          }
        }
      });
      modulesData.jd_ql.syq.forEach((ql, index_ql) => {
        if (!ql.grqch || !ql.zjhm) {
          modulesData.jd_ql.syq.splice(index_ql, 1);
        }
      });
      modulesData.jd_ql.dyq.forEach((ql, index_ql) => {
        if (!ql.grqch || !ql.zjhm) {
          modulesData.jd_ql.dyq.splice(index_ql, 1);
        }
      });
      modulesData.jd_ql.yyq.forEach((ql, index_ql) => {
        if (!ql.grqch || !ql.zjhm) {
          modulesData.jd_ql.yyq.splice(index_ql, 1);
        }
      });
      modulesData.jd_ql.xzq.forEach((ql, index_ql) => {
        if (!ql.grqch || !ql.zjhm) {
          modulesData.jd_ql.xzq.splice(index_ql, 1);
        }
      });
      return modulesData;
    },
    //20210902 提交的验证是否都已签名
    //面对面逻辑
    //1.判断需要验证的人名+证件号码
    //1.1权利人 或则 代理人 有代理人时取代理人
    //2.与获取签名附件的对比
    //现在 签名无法区分将登已登……
    async verifySignatureFn(callback) {
      if (callback) {
        callback();
      }
      // //先获取最新的附件
      // await this.$api.getZjList({ywbh: `${this.ywbh}`}).then(async res=>{
      // 	let index = res.total.findIndex(val=>{return val.wjmc=='电子签名'})
      // 	let fjList = index!=-1?res.total[index].uploadList:[]
      // 	let verifyYD = [];
      // 	let verifyJD = [];
      // 	let hasYDdlr = false;
      // 	let hasJDdlr = false;
      // 	//代理人的判断
      // 	this.modulesData.zjr.forEach(zjr=>{
      // 		if(zjr.zjrlb.indexOf('已登')!=-1&&zjr.zjrlb.indexOf('代理人')!=-1){
      // 			hasYDdlr = true;
      // 			verifyYD.push(Object.assign({sfqm:'否'},zjr));
      // 		}
      // 		if(zjr.zjrlb.indexOf('将登')!=-1&&zjr.zjrlb.indexOf('代理人')!=-1){
      // 			hasJDdlr = true;
      // 			verifyJD.push(Object.assign({sfqm:'否'},zjr));
      // 		}
      // 	})
      // 	//获取已登 权利人 有代理人或者是单位就不加了
      // 	if(!hasYDdlr){
      // 		this.modulesData.yd_gr.forEach(yd=>{
      // 			if(yd.qllb==this.ywdy.hddy.hdczqllb&&this.$bit.isGRFn(yd.zjlb)){
      // 				verifyYD.push(Object.assign({sfqm:'否'},yd));
      // 			}
      // 		})
      // 	}
      // 	//获取将登 权利人 有代理人或者是单位就不加了
      // 	if(!hasJDdlr){
      // 		this.modulesData.jd_gr.forEach(jd=>{
      // 			if(jd.qllb==this.ywdy.hddy.hdczqllb&&this.$bit.isGRFn(jd.zjlb)){
      // 				verifyYD.push(Object.assign({sfqm:'否'},jd));
      // 			}
      // 		})
      // 	}
      // 	//判断是否签名
      // 	verifyYD.forEach(yd=>{
      // 		for (let qm of fjList) {
      // 			if(yd.grqch==qm.czzt&&yd.zjhm==qm.czztdm){
      // 				yd.sfqm = '是';
      // 				break;
      // 			}
      // 		}
      // 	})
      // 	verifyJD.forEach(jd=>{
      // 		for (let qm of fjList) {
      // 			if(jd.grqch==qm.czzt&&jd.zjhm==qm.czztdm){
      // 				jd.sfqm = '是';
      // 				break;
      // 			}
      // 		}
      // 	})
      // 	if(verifyYD.findIndex(val=>{return val.sfqm!='是'})!=-1||verifyJD.findIndex(val=>{return val.sfqm!='是'})!=-1){
      // 		console.log(fjList,verifyYD,verifyJD)
      // 		await this.$loading.hide();
      // 		await this.$confirm('还有人员没有签字!', [{text: '知道了'}]);
      // 	}else{
      // 		if(callback){
      // 			callback();
      // 		}
      // 	}
      // })
    },

    yananSave() {
      this.modulesData.jd_gr = this.modulesData.jd_gr.filter(item => {
        if (item.zjlb == '统一社会信用代码') {
          return item.zjhm != '' && item.grqch != ''
        } else {
          return item.zjhm != '' && /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(item.zjhm) && item.grqch != ''
        }
      })
      //为添加的将登个人添加将登权利 为代理人模式添加法定代理人
      this.modulesData.jd_ql = { dyq: [], syq: [], xzq: [], yyq: [] }
      this.modulesData.jd_gr.forEach(item => {
        if (item.qllb == '所有权') {
          let addql = true
          //如果在将登权利里面存在将登个人的信息则不为这个人添加将登信息
          this.modulesData.jd_ql.syq.forEach(syq => {
            if (syq.grqch == item.grqch && syq.zjhm == item.zjhm) {
              addql = false
            }
          })

          if (addql) {
            this.$bit.addJDQLFn(this.modulesData, this.ywdy.hddy, item);
          }
        }
      })
      this.modulesData.jd_gr.forEach(item => {
        if (item.qllb == '所有权') {
          this.modulesData.jd_ql.syq.forEach(syq => {
            if (syq.grqch == item.grqch && syq.zjhm == item.zjhm) {
              syq.gyqk = item.ql_gyqk
              syq.gyfe = item.ql_gyfe
            }
          })
        }
      })
    },

    yananQuery() {
      this.modulesData.jd_gr.forEach(item => {
        if (item.qllb == '抵押权' && item.grlb == '抵押权人') {
          item.dyxxsz = []
          this.modulesData.jd_ql.dyq.forEach(ql => {
            if (item.zjhm == ql.zjhm) {
              item.dyxxsz.push(ql)
            }
          })
        }
      })
    },

    qlinfoSave() {
      this.modulesData.jd_ql.dyq = []
      this.modulesData.jd_gr.forEach(item => {
        if (item.qllb == '抵押权' && item.grlb == '抵押权人') {
          item.dyxxsz.forEach(ql => {
            ql.grqch = item.grqch
            ql.zjhm = item.zjhm
            ql.zjlb = item.zjlb
          })
          this.modulesData.jd_ql.dyq = [...this.modulesData.jd_ql.dyq, ...item.dyxxsz]
        }
      })
    },
    dzqmqz() {
      this.init()
    },
    hinfochange() {

      return new Promise((reslove) => {
        if ((this.versionType.indexOf('北海') >= 0 && (this.ywdy.hddy.sjywmc == '期房限制备案新建'))||this.ywdy.hddy.sjywmc == '现房限制新建') {
          let index = 0
          this.tabArr.forEach((item, i) => {
            if (item.indexOf('tab_jd_gr_') >= 0) {
              index = i
            }
          })
          if (!this.$refs[this.tabArr[index]][0].validate()) {
            this.$message.error('请先填写限制人信息！')
            this.$loading.hide()
            return false
          }

          this.isLoad = true
          let zlist = []
          this.xzhlist.forEach(item => {
            let obj = { zl: item.zl }
            obj.hlist = []
            item.hlist.forEach(h => {
              if (h.sfyx == '1') {
                obj.hlist.push({ ...h })
              }
            })
            zlist.push(obj)
          })
          this.modulesData.yd_f.zhlist.forEach(zh => {
            zlist.forEach(xgz => {
              if (zh.zl == xgz.zl) {
                zh.hlist = xgz.hlist
              }
            })
          })
          this.qlchange('save')
          this.isLoad = false
          reslove()
        } else if(
          (this.versionType.indexOf('北海') >= 0 && (this.ywdy.hddy.sjywmc == '期房限制备案注销'))||
           this.ywdy.hddy.sjywmc == '现房限制注销'
          ){
          this.isLoad = true
          let zlist = []
          this.xzhlist.forEach(item => {
            let obj = { zl: item.zl }
            obj.hlist = []
            item.hlist.forEach(h => {
              if (h.sfyx == '1') {
                obj.hlist.push({ ...h })
              }
            })
            zlist.push(obj)
          })
          this.modulesData.yd_f.zhlist.forEach(zh => {
            zlist.forEach(xgz => {
              if (zh.zl == xgz.zl) {
                zh.hlist = xgz.hlist
              }
            })
          })
          this.modulesData.jd_ql.dyq = [this.modulesData.jd_ql.dyq[0]]
          this.modulesData.jd_ql.syq = [this.modulesData.jd_ql.syq[0]]
          this.modulesData.jd_ql.xzq = [this.modulesData.jd_ql.xzq[0]]
          this.modulesData.jd_ql.yyq = [this.modulesData.jd_ql.yyq[0]]

          this.modulesData.yd_ql.dyq = [this.modulesData.yd_ql.dyq[0]]
          this.modulesData.yd_ql.syq = [this.modulesData.yd_ql.syq[0]]
          this.modulesData.yd_ql.xzq = [this.modulesData.yd_ql.xzq[0]]
          this.modulesData.yd_ql.yyq = [this.modulesData.yd_ql.yyq[0]]
          this.isLoad = false
          reslove()
        }else {
          reslove()
        }
      })


    },
    changehouse(e) {
      this.xzhlist.forEach(item => {
        item.hlist.forEach(h => {
          if (h.fbm == e.fbm) {
            if(e.sfyx==1){
              this.hCountNo = this.hCountNo + 1
            }else{
              this.hCountNo = this.hCountNo - 1
            }
            h.sfyx = e.sfyx
          }
        })
      })
    },
    //北海限制新建 人权转换方法
    qlchange(str){
      console.log(this.modulesData.yd_f.zhlist)
      if(str == 'query'){
        let jdgr = []
        this.modulesData.jd_gr.forEach(item=>{
          if(item.qllb !='限制权'){
            jdgr.push(item)
          }else{
            jdgr.unshift(item)
          }
        })
        this.modulesData.jd_gr = JSON.parse(JSON.stringify(jdgr))
        this.modulesData.jd_gr.forEach(item=>{
          if(item.qllb == '限制权'){
            if( this.modulesData.jd_ql.xzq.length==0){
              item.xzqql = {}
            }else{
              item.xzqql = {
                jyywzmzshm : this.modulesData.jd_ql.xzq[0].jyywzmzshm,
                qlqsrq :this.modulesData.jd_ql.xzq[0].qlqsrq,
                qljsrq :this.modulesData.jd_ql.xzq[0].qljsrq
              }
            }
          }
        })
      }else{
        let sm = this.modulesData.jd_ql.xzq[0].sm
        this.modulesData.jd_ql.xzq = []
    
       
        this.modulesData.jd_gr.forEach(gr=>{
          this.modulesData.yd_f.zhlist.forEach(zh=>{
            zh.hlist.forEach(h=>{
              console.log(h)
              if(gr.qllb == '限制权'){
                gr.xzqql.zjhm = gr.zjhm
                gr.xzqql.grqch = gr.grqch
                gr.xzqql.zjlb = gr.zjlb
                gr.xzqql.djdydm = h.hdjdydm
                gr.xzqql.hdjdydm = h.hdjdydm
                gr.xzqql.fbm = h.fbm
                gr.xzqql.js = gr.js
                gr.xzqql.qllb = '限制权'
                gr.xzqql.jyywzmzshm = this.modulesData.jd_gr[0].xzqql.jyywzmzshm
                gr.xzqql.qlqsrq = this.modulesData.jd_gr[0].xzqql.qlqsrq
                gr.xzqql.qljsrq = this.modulesData.jd_gr[0].xzqql.qljsrq
                gr.xzqql.sm = sm
                let obj = JSON.parse(JSON.stringify( gr.xzqql))
                this.modulesData.jd_ql.xzq.push(obj)
              }
            })
          })
        })
        let syqobj =   JSON.parse(JSON.stringify( this.modulesData.yd_ql.syq[0]))
        let xzqobj =   JSON.parse(JSON.stringify( this.modulesData.yd_ql.xzq[0]))
        let dyqobj =   JSON.parse(JSON.stringify( this.modulesData.yd_ql.dyq[0]))
        let yyqobj =   JSON.parse(JSON.stringify( this.modulesData.yd_ql.yyq[0]))
        this.modulesData.yd_ql.syq = []
        this.modulesData.yd_ql.xzq = []
        this.modulesData.yd_ql.dyq = []
        this.modulesData.yd_ql.yyq = []
        this.modulesData.yd_f.zhlist.forEach(zh=>{
            zh.hlist.forEach(h=>{
              syqobj.djdydm = h.hdjdydm
              syqobj.hdjdydm = h.hdjdydm
              syqobj.fbm = h.fbm

              xzqobj.djdydm = h.hdjdydm
              xzqobj.hdjdydm = h.hdjdydm
              xzqobj.fbm = h.fbm

              dyqobj.djdydm = h.hdjdydm
              dyqobj.hdjdydm = h.hdjdydm
              dyqobj.fbm = h.fbm

              yyqobj.djdydm = h.hdjdydm
              yyqobj.hdjdydm = h.hdjdydm
              yyqobj.fbm = h.fbm

              
              this.modulesData.yd_ql.syq.push(JSON.parse(JSON.stringify( syqobj)))
              this.modulesData.yd_ql.xzq.push(JSON.parse(JSON.stringify( xzqobj)))
              this.modulesData.yd_ql.dyq.push(JSON.parse(JSON.stringify( dyqobj)))
              this.modulesData.yd_ql.yyq.push(JSON.parse(JSON.stringify( yyqobj)))
            })
        })
          
      }
    },
    huitui(){
      if (this.yjnr != '' && this.yjnr != null) {
        this.$http.post('/workflow/back', { hdxh: this.ywxh, ywbh: this.ywbh, yijian: this.yjnr }).then(res => {
          this.$loading.show()
            this.dialog = false
            this.$message.success('回退成功')
            this.$router.replace('/yewuliucheng?ywxh='+this.ywxh)
        })
      } else {
        this.$message.error('意见内容不能为空')
      }
    },
    tijiao(){
      if (this.yjnr != '' && this.yjnr != null) {
        this.$loading.show()
        this.$api.submitData({ hdxh: this.ywxh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
          this.$loading.show()
          this.dialog = false
          this.$router.replace('/yewuliucheng?ywxh='+this.ywxh)
          this.$message.success('审核成功')
        })
      } else {
        this.$message.error('意见内容不能为空')
      }
   
    },

  }
};
</script>
<style lang="scss" scoped>
.page-detail {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
}

.huituianniu {
  background: #f54743 !important;
  border-color: #f54743 !important;
  color: #fff;
  border-radius: 3px;
}
.tijiaoanniu {
  background: #1d87d1 !important;
  border-color: #1d87d1 !important;
  color: #fff;
  border-radius: 3px;
}
</style>
