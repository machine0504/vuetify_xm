<template>
    <div>
        <h3>第十九条 建筑物区分所有权</h3>
        <!--   t19p1     -->
        <p>（一）买受人对其建筑物专有部分享有占有、使用、收益和处分的权利。</p>
        <!--   t19p2     -->
        <p>（二）以下部位归业主共有：</p>
        <!--   t19p3     -->
        <p>1．建筑物的基础、承重结构、外墙、屋顶等基本结构部分，通道、楼梯、大堂等公共通行部分，消防、公共照明等附属设施、设备，避难层、设备层或者设备间等结构部分；</p>
        <!--   t19p4     -->
        <p>2．该商品房所在建筑区划内的道路（属于城镇公共道路的除外）、绿地（属于城镇公共绿地或者明示属于个人的除外）、占用业主共有的道路或者其他场地用于停放汽车的车位、物业服务用房；</p>
        <!--   t19p5     -->
        <p>3．
            <ht-text-area-auto-complete xxl
                              v-model="htnr.t19p5_1"
                              :history.sync="history.t19p5_1" />
        </p>
        <!--   t19p6     -->
        <p>（三）双方对其他配套设施约定如下：</p>
        <!--   t19p7     -->
        <p>1．规划的车位、车库：
            <ht-text-area-auto-complete v-model="htnr.t19p7_1"
                              :history.sync="history.t19p7_1" />
        </p>
        <!--   t19p8     -->
        <p>2．会所：
            <ht-text-area-auto-complete v-model="htnr.t19p8_1"
                              :history.sync="history.t19p8_1" />
        </p>
        <!--   t19p9     -->
        <p>3．
            <ht-text-area-auto-complete xxl
                              v-model="htnr.t19p9_1"
                              :history.sync="history.t19p9_1" />
        </p>

        <h3>第二十条 税费</h3>
        <!--   t20p1     -->
        <p>双方应当按照国家的有关规定，向相应部门缴纳因该商品房买卖发生的税费。 </p>

        <h3>第二十一条 销售和使用承诺</h3>
        <!--   t21p1     -->
        <p>1．出卖人承诺不采取分割拆零销售、返本销售或者变相返本销售的方式销售商品房；不采取售后包租或者变相售后包租的方式销售未竣工商品房。</p>
        <!--   t21p2     -->
        <p>2．出卖人承诺按照规划用途进行建设和出售，不擅自改变该商品房使用性质，并按照规划用途办理房屋登记。出卖人不得擅自改变与该商品房有关的共用部位和设施的使用性质。</p>
        <!--   t21p3     -->
        <p>3．出卖人承诺对商品房的销售，不涉及依法或者依规划属于买受人共有的共用部位和设施的处分。</p>
        <!--   t21p4     -->
        <p>4．出卖人承诺已将遮挡或妨碍房屋正常使用的情况告知买受人。具体内容见附件十一。</p>
        <!--   t21p5     -->
        <p>5．买受人使用该商品房期间，不得擅自改变该商品房的用途、建筑主体结构和承重结构。</p>
        <!--   t21p6     -->
        <p>6．
            <ht-text-area-auto-complete xxl
                              v-model="htnr.t21p6_1"
                              :history.sync="history.t21p6_1" />
        </p>
        <!--   t21p7     -->
        <p>7．
            <ht-text-area-auto-complete xxl
                              v-model="htnr.t21p7_1"
                              :history.sync="history.t21p7_1" />
        </p>

        <h3>第二十二条 送达</h3>
        <!--   t22p1     -->
        <p>出卖人和买受人保证在本合同中记载的通讯地址、联系电话均真实有效。任何根据本合同发出的文件，均应采用书面形式，以
            <ht-radio-group-input v-model="htnr.t22p1_1"
                                  :history.sync="history.t22p1_1"
                                  :items="['邮政快递','邮寄挂号信']" />
            方式送达对方。任何一方变更通讯地址、联系电话的，应在变更之日起
            <ht-auto-complete sm
                              v-model="htnr.t22p1_2"
                              number
                              :history.sync="history.t22p1_2" />
            日内书面通知对方。变更的一方未履行通知义务导致送达不能的，应承担相应的法律责任。
        </p>

        <h3>第二十三条 买受人信息保护</h3>
        <!--   t23p1     -->
        <p>
            出卖人对买受人信息负有保密义务。非因法律、法规规定或国家安全机关、公安机关、检察机关、审判机关、纪检监察部门执行公务的需要，未经买受人书面同意，出卖人及其销售人员和相关工作人员不得对外披露买受人信息，或将买受人信息用于履行本合同之外的其他用途。</p>

        <h3>第二十四条 争议解决方式</h3>
        <!--   t24p1     -->
        <p>本合同在履行过程中发生的争议，由双方当事人协商解决，也可通过消费者协会等相关机构调解; 或按照下列第
            <ht-select ssm
                       v-model="htnr.t24p1_1"
                       :history.sync="history.t24p1_1"
                       :items="['1','2']" />
            种方式解决：
        </p>
        <!--   t24p2     -->
        <p>1．依法向房屋所在地人民法院起诉。</p>
        <!--   t24p3     -->
        <p>2．提交
            <ht-auto-complete v-model="htnr.t24p3_1"
                              :disabled="htnr.t24p1_1 !== '2'"
                              :history.sync="history.t24p3_1" />
            仲裁委员会仲裁。
        </p>

        <h3>第二十五条 补充协议</h3>
        <!--   t25p1     -->
        <p>对本合同中未约定或约定不明的内容，双方可根据具体情况签订书面补充协议（补充协议见附件十二）。</p>
        <!--   t25p2     -->
        <p>补充协议中含有不合理的减轻或免除本合同中约定应当由出卖人承担的责任，或不合理的加重买受人责任、排除买受人主要权利内容的，仍以本合同为准。</p>

        <h3>第二十六条 合同生效</h3>
        <!--   t26p1     -->
        <p>本合同自双方签字或盖章之日起生效。本合同的解除应当采用书面形式。</p>
        <!--   t26p2     -->
        <p>本合同一式
            <ht-auto-complete ssm
                              v-model="htnr.t26p2_1"
                              number
                              :history.sync="history.t26p2_1" />
            份，其中出卖人
            <ht-auto-complete ssm
                              v-model="htnr.t26p2_2"
                              number
                              :history.sync="history.t26p2_2" />
            份，买受人
            <ht-auto-complete ssm
                              v-model="htnr.t26p2_3"
                              number
                              :history.sync="history.t26p2_3" />
            份，【
            <ht-auto-complete md
                              :history.sync="history.t26p2_4"
                              v-model="htnr.t26p2_4" />
            】
            <ht-auto-complete ssm
                              :history.sync="history.t26p2_5"
                              v-model="htnr.t26p2_5"
                              number />
            份，【
            <ht-auto-complete md
                              :history.sync="history.t26p2_6"
                              v-model="htnr.t26p2_6" />
            】
            <ht-auto-complete ssm
                              :history.sync="history.t26p2_7"
                              v-model="htnr.t26p2_7"
                              number />
            份。合同附件与本合同具有同等法律效力。
        </p>
		<p>出卖人（签字或盖章）：</p>
		<p>【法定代表人】（签字或盖章）：</p>
		<p>【委托代理人】（签字或盖章）：</p>
		<p>签订时间：<ht-date-picker v-model="htnr.t26p3_1" :history.sync="history.t26p3_1" /></p>
		<p>签订地点：<ht-auto-complete md :history.sync="history.t26p4_1" v-model="htnr.t26p4_1" /></p>
		<p>买受人（签字或盖章）：</p>
		<p>【法定代表人】（签字或盖章）：</p>
		<p>【委托代理人】（签字或盖章）：</p>
		<p>【法定代理人】（签字或盖章）：</p>
		<p>签订时间：<ht-date-picker v-model="htnr.t26p5_1" :history.sync="history.t26p5_1" /></p>
		<p>签订地点：<ht-auto-complete md :history.sync="history.t26p6_1" v-model="htnr.t26p6_1" /></p>
        
		<h3>附件一 房屋平面图（应当标明方位）</h3>
        <!--   f1p1     -->
        <p>1．房屋分层分户图（应当标明详细尺寸，并约定误差范围）</p>
        <!--   f1p2     -->
        <p>2．建设工程规划方案总平面图</p>
        <!--   f1p3     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f1p3_1"
                                        :history.sync="history.f1p3_1" />
        </p>

        <h3>附件二 关于该商品房共用部位的具体说明（可附图说明）</h3>
        <!--   f2p1     -->
        <p>1．纳入该商品房分摊的共用部位的名称、面积和所在位置</p>
        <!--   f2p2     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f2p2_1"
                                        :history.sync="history.f2p2_1" />
        </p>
        <!--   f2p3     -->
        <p>2．未纳入该商品房分摊的共用部位的名称、所在位置</p>
        <!--   f2p4     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f2p4_1"
                                        :history.sync="history.f2p4_1" />
        </p>

        <h3>附件三 抵押权人同意该商品房转让的证明及关于抵押的相关约定</h3>
        <!--   f3p1     -->
        <p>1．抵押权人同意该商品房转让的证明</p>
        <!--   f3p2     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f3p2_1"
                                        :history.sync="history.f3p2_1" />
        </p>
        <!--   f3p3     -->
        <p>2．解除抵押的条件和时间</p>
        <!--   f3p4     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f3p4_1"
                                        :history.sync="history.f3p4_1" />
        </p>
        <!--   f3p5     -->
        <p>3．关于抵押的其他约定</p>
        <!--   f3p6     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f3p6_1"
                                        :history.sync="history.f3p6_1" />
        </p>


        <h3>附件四 出卖人提供的承租人放弃优先购买权的声明</h3>
        <!--   f4p1     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f4p1_1"
                                        :history.sync="history.f4p1_1" />
        </p>


        <h3>附件五 关于该商品房价款的计价方式、总价款、付款方式及期限的具体约定</h3>
        <!--   f5p1     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f5p1_1"
                                        :history.sync="history.f5p1_1" />
        </p>


        <h3>附件六 关于本项目内相关设施、设备的具体约定</h3>
        <!--   f6p1     -->
        <p>1．相关设施的位置及用途</p>
        <!--   f6p2     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f6p2_1"
                                        :history.sync="history.f6p2_1" />
        </p>
        <!--   f6p3     -->
        <p>2．其他约定</p>
        <!--   f6p4     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f6p4_1"
                                        :history.sync="history.f6p4_1" />
        </p>


        <h3>附件七 关于装饰装修及相关设备标准的约定</h3>
        <!--   f7p1     -->
        <p>交付的商品房达不到本附件约定装修标准的，按照本合同第十四条第（三）款约定处理。出卖人未经双方约定增加的装置、装修、装饰，视为无条件赠送给买受人。</p>
        <!--   f7p2     -->
        <p>双方就装饰装修主要材料和设备的品牌、产地、规格、数量等内容约定如下： </p>
        <!--   f7p3     -->
        <p>1．外墙：
            <ht-radio-group-input v-model="htnr.f7p3_1"
                                  :history.sync="history.f7p3_1"
                                  :items="['瓷砖','涂料','玻璃幕墙']" />
            ；
        </p>
        <!--   f7p4     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p4_1"
                                        :history.sync="history.f7p4_1" />
        </p>
        <!--   f7p5     -->
        <p>2．起居室：</p>
        <!--   f7p6     -->
        <p>（1）内墙：
            <ht-radio-group-input v-model="htnr.f7p6_1"
                                  :history.sync="history.f7p6_1"
                                  :items="['涂料','壁纸']" />
            ；
        </p>
        <!--   f7p7     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p7_1"
                                        :history.sync="history.f7p7_1" />
        </p>
        <!--   f7p8     -->
        <p>（2）顶棚：
            <ht-radio-group-input v-model="htnr.f7p8_1"
                                  :history.sync="history.f7p8_1"
                                  :items="['石膏板吊顶','涂料']" />
            ；
        </p>
        <!--   f7p9     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p9_1"
                                        :history.sync="history.f7p9_1" />
        </p>
        <!--   f7p10     -->
        <p>3）室内地面：
            <ht-radio-group-input v-model="htnr.f7p10_1"
                                  :history.sync="history.f7p10_1"
                                  :items="['大理石','花岗岩','水泥抹面','实木地板']" />
            ；
        </p>
        <!--   f7p11     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p11_1"
                                        :history.sync="history.f7p11_1" />
        </p>
        <!--   f7p12     -->
        <p>3．厨房：</p>
        <!--   f7p13     -->
        <p>（1）地面：
            <ht-radio-group-input v-model="htnr.f7p13_1"
                                  :history.sync="history.f7p13_1"
                                  :items="['水泥抹面','瓷砖']" />
            ；
        </p>
        <!--   f7p14     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p14_1"
                                        :history.sync="history.f7p14_1" />
        </p>
        <!--   f7p15     -->
        <p>（2）墙面：
            <ht-radio-group-input v-model="htnr.f7p15_1"
                                  :history.sync="history.f7p15_1"
                                  :items="['耐水腻子','瓷砖']" />
            ；
        </p>
        <!--   f7p16     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p16_1"
                                        :history.sync="history.f7p16_1" />
        </p>
        <!--   f7p17     -->
        <p>（3）顶棚：
            <ht-radio-group-input v-model="htnr.f7p17_1"
                                  :history.sync="history.f7p17_1"
                                  :items="['水泥抹面','石膏吊顶']" />
            ；
        </p>
        <!--   f7p18     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p18_1"
                                        :history.sync="history.f7p18_1" />
        </p>
        <!--   f7p19     -->
        <p>（4）厨具：
            <ht-auto-complete xxl
                              v-model="htnr.f7p19_1"
                              :history.sync="history.f7p19_1" />
            。
        </p>
        <!--   f7p20     -->
        <p>4．卫生间：</p>
        <!--   f7p20     -->
        <p>（1）地面：
            <ht-radio-group-input v-model="htnr.f7p20_1"
                                  :history.sync="history.f7p20_1"
                                  :items="['水泥抹面','瓷砖']" />
            ；
        </p>
        <!--   f7p21     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p21_1"
                                        :history.sync="history.f7p21_1" />
        </p>
        <!--   f7p22     -->
        <p>（2）墙面：
            <ht-radio-group-input v-model="htnr.f7p22_1"
                                  :history.sync="history.f7p22_1"
                                  :items="['耐水腻子','瓷砖']" />
            ；
        </p>
        <!--   f7p23     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p23_1"
                                        :history.sync="history.f7p23_1" />
        </p>
        <!--   f7p24     -->
        <p>（3）顶棚：
            <ht-radio-group-input v-model="htnr.f7p24_1"
                                  :history.sync="history.f7p24_1"
                                  :items="['水泥抹面','石膏吊顶']" />
            ；
        </p>
        <!--   f7p25     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p25_1"
                                        :history.sync="history.f7p25_1" />
        </p>
        <!--   f7p26     -->
        <p>（4）卫生器具：
            <ht-auto-complete xxl
                              v-model="htnr.f7p26_1"
                              :history.sync="history.f7p26_1" />
            。
        </p>
        <!--   f7p27     -->
        <p>5．阳台：
            <ht-radio-group-input v-model="htnr.f7p27_1"
                                  :history.sync="history.f7p27_1"
                                  :items="['塑钢封闭','铝合金封闭','断桥铝合金封闭','不封闭']" />
            ；
        </p>
        <!--   f7p28     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f7p28_1"
                                        :history.sync="history.f7p28_1" />
        </p>
        <!--   f7p29     -->
        <p>6．电梯：</p>
        <!--   f7p30     -->
        <p>（1）品牌：
            <ht-auto-complete v-model="htnr.f7p30_1"
                              :history.sync="history.f7p30_1" />
            ；
        </p>
        <!--   f7p31     -->
        <p>（2）型号：
            <ht-auto-complete v-model="htnr.f7p31_1"
                              :history.sync="history.f7p31_1" />
            ；
        </p>
        <!--   f7p32     -->
        <p>7．管道：
            <ht-auto-complete xxl
                              v-model="htnr.f7p32_1"
                              :history.sync="history.f7p32_1" />
            。
        </p>
        <!--   f7p33     -->
        <p>8．窗户：
            <ht-auto-complete xxl
                              v-model="htnr.f7p33_1"
                              :history.sync="history.f7p33_1" />
            。
        </p>
        <!--   f7p34     -->
        <p>9．
            <ht-auto-complete xxl
                              v-model="htnr.f7p34_1"
                              :history.sync="history.f7p34_1" />
            。
        </p>
        <!--   f7p35     -->
        <p>10．
            <ht-auto-complete xxl
                              v-model="htnr.f7p35_1"
                              :history.sync="history.f7p35_1" />
            。
        </p>


        <h3>附件八 关于保修范围、保修期限和保修责任的约定</h3>
        <!--   f8p1     -->
        <p>
            该商品房为住宅的，出卖人应当提供《住宅质量保证书》；该商品房为非住宅的，双方可参照《住宅质量保证书》中的内容对保修范围、保修期限和保修责任等进行约定。该商品房的保修期自房屋交付之日起计算，关于保修期限的约定不应低于《建设工程质量管理条例》第四十条规定的最低保修期限。</p>
        <!--   f8p2     -->
        <p>（一）保修项目、期限及责任的约定</p>
        <!--   f8p3     -->
        <p>1．地基基础和主体结构：</p>
        <!--   f8p4     -->
        <p>保修期限为：
            <ht-auto-complete sm
                              v-model="htnr.f8p4_1"
                              :history.sync="history.f8p4_1" />
            （不得低于设计文件规定的该工程的合理使用年限）；

        </p>
        <!--   f8p5     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f8p5_1"
                                        :history.sync="history.f8p5_1" />
        </p>
        <!--   f8p6     -->
        <p>2．屋面防水工程、有防水要求的卫生间、房间和外墙面的防渗漏： </p>
        <!--   f8p7     -->
        <p> 保修期限为：
            <ht-auto-complete sm
                              v-model="htnr.f8p7_1"
                              :history.sync="history.f8p7_1" />
            （不得低于5年）；
        </p>
        <!--   f8p8     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f8p8_1"
                                        :history.sync="history.f8p8_1" />
        </p>
        <!--   f8p9     -->
        <p>3．供热、供冷系统和设备：</p>
        <!--   f8p10     -->
        <p>保修期限为：
            <ht-auto-complete sm
                              v-model="htnr.f8p10_1"
                              :history.sync="history.f8p10_1" />
            （不得低于2个采暖期、供冷期）；
            <ht-auto-complete v-model="htnr.f8p10_2"
                              :history.sync="history.f8p10_2" />
            。
        </p>
        <!--   f8p11     -->
        <p>4．电气管线、给排水管道、设备安装：</p>
        <!--   f8p12     -->
        <p>保修期限为：
            <ht-auto-complete sm
                              v-model="htnr.f8p12_1"
                              :history.sync="history.f8p12_1" />
            （不得低于2年）；
        </p>
        <!--   f8p13     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f8p13_1"
                                        :history.sync="history.f8p13_1" />
        </p>
        <!--   f8p14     -->
        <p>5．装修工程：</p>
        <!--   f8p15     -->
        <p>保修期限为：
            <ht-auto-complete sm
                              v-model="htnr.f8p15_1"
                              :history.sync="history.f8p15_1" />
            （不得低于2年）；
        </p>
        <!--   f8p16     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f8p16_1"
                                        :history.sync="history.f8p16_1" />
        </p>
        <!--   f8p17     -->
        <p>6．
            <ht-auto-complete xxl
                              v-model="htnr.f8p17_1"
                              :history.sync="history.f8p17_1" />
        </p>

        <!--   f8p18     -->
        <p>7．
            <ht-auto-complete xxl
                              v-model="htnr.f8p18_1"
                              :history.sync="history.f8p18_1" />
        </p>

        <!--   f8p19     -->
        <p>8．
            <ht-auto-complete xxl
                              v-model="htnr.f8p19_1"
                              :history.sync="history.f8p19_1" />
        </p>
        <!--   f8p20     -->
        <p>（二）其他约定。</p>
        <!--   f8p21     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f8p21_1"
                                        :history.sync="history.f8p21_1" />
        </p>


        <h3>附件九 关于质量担保的证明附件</h3>
        <!--   f9p1     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f9p1_1"
                                        :history.sync="history.f9p1_1" />
        </p>


        <h3>附件十 关于前期物业管理的约定</h3>
        <!--   f10p1     -->
        <p>1．前期物业服务合同</p>
        <!--   f10p2     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f10p2_1"
                                        :history.sync="history.f10p2_1" />
        </p>
        <!--   f10p3     -->
        <p>2.临时管理规约</p>
        <!--   f10p4     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f10p4_1"
                                        :history.sync="history.f10p4_1" />
        </p>


        <h3>附件十一 出卖人关于遮挡或妨碍房屋正常使用情况的说明</h3>
        <!--   f11p1     -->
        <p>（如：该商品房公共管道检修口、柱子、变电箱等有遮挡或妨碍房屋正常使用的情况）</p>
        <!--   f11p2     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f11p2_1"
                                        :history.sync="history.f11p2_1" />
        </p>


        <h3>附件十二 补充协议</h3>
        <!--   f12p1     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.f12p1_1"
                                        :history.sync="history.f12p1_1" />
        </p>


    </div>
</template>

<script>
    import HtRadioGroupInput from '../components/HtRadioGroupInput'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'
    import HtSelect from '@/pages/ctt/ht/components/HtSelect'
	import HtDatePicker from '../components/HtDatePicker'
	
    export default {
        name: "chapter8",
        components: {HtDatePicker, HtSelect, HtTextAreaAutoComplete, HtAutoComplete, HtRadioGroupInput},
        props: {
            value: Object,
            ywInfo: Object,
            ycnr: {
                type: Object
            },
        },
        data() {
            return {}
        },
        computed: {
            htnr: {
                get() {
                    return this.value
                },
                set(val) {
                    this.$emit('input', val)
                }
            },
            history: {
                get() {
                    if (this.ycnr) {
                        return this.ycnr
                    }
                    return {}
                },
                set(val) {
                    this.$emit('update:ycnr', val)
                }
            }
        },
        mounted() {
            this.htnr = {...this.htnr}
        }

    }
</script>
