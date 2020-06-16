<template>
    <div>
        <h3 class="">第一条 项目建设依据</h3>
        <p>

            1、出卖人以
            <ht-radio-group-input v-model="ywInfo.syqhqfs" :items="syqhqfsItems"></ht-radio-group-input>
            方式取得坐落于
            <ht-input v-model="ywInfo.zd"/>
            地块的建设用地使用权。该地块
            <ht-radio-group v-model="ywInfo.zhlx" :items="zhlxItems"></ht-radio-group>
            为
            <ht-input v-model="ywInfo.zhao"></ht-input>
            ，土地使用权面积为
            <ht-input v-model="ywInfo.zdmj"></ht-input>
            平方米。买受人购买的商品房(以下简称该商品房)所占用的土地用途为
            <ht-input v-model="ywInfo.tdyt"></ht-input>
            ，土地使用权起始日期为
            <ht-input v-model="ywInfo.zdsyqqsrq"></ht-input>
            ，土地使用权终止日期为
            <ht-input v-model="ywInfo.zdsyqzzrq"></ht-input>
            。
        </p>
        <p>

            2、出卖人经批准，在上述地块上建设的商品房项目核准名称为
            <ht-input v-model="ywInfo.xmmc"/>
            ，建设工程规划许可证号为
            <ht-input v-model="ywInfo.zh1"/>
            ，建筑工程施工许可证号为
            <ht-input v-model="ywInfo.zh2"/>
            。
        </p>
        <h3>第二条 预售依据</h3>
        <p>

            该商品房已由
            <ht-input v-model="ywInfo.fzjg"/>
            批准预售，预售许可证号为
            <ht-input v-model="ywInfo.ysxkzh"/>
            。
        </p>
        <h3>第三条 商品房基本情况</h3>
        <p>

            1、该商品房的规划用途为
            <ht-radio-group-input v-model="ywInfo.ghyt" :items="ghytItems"></ht-radio-group-input>
            。
        </p>
        <p>

            2、该商品房所在建筑物的主体结构为
            <ht-input v-model="ywInfo.jzjg"/>
            ，建筑总层数为
            <ht-input v-model="ywInfo.zcs"/>
            层，其中地上
            <ht-input v-model="ywInfo.dscs"/>
            层，地下
            <ht-input v-model="ywInfo.dxcs"/>
            层。
        </p>
        <p>

            3、该商品房为第一条规定项目中的
            <ht-input v-model="ywInfo.zl"/>
            。房屋竣工后，如房号发生改变，不影响该商品房的特定位置。该商品房的平面图见附件一。
        </p>
        <p>

            4、该商品房的房产测绘机构为
            <ht-input v-model="ywInfo.chjg"/>
            ，其预测建筑面积共
            <ht-input v-model="ywInfo.jzmj"/>
            平方米，其中套内建筑面积
            <ht-input v-model="ywInfo.tnjzmj"/>
            平方米，分摊共有建筑面积
            <ht-input v-model="ywInfo.ftjzmj"/>
            平方米。该商品房共用部位见附件二。
        </p>
        <p>

            该商品房层高为
            <ht-input v-model="ywInfo.cg"/>
            米，有
            <ht-input v-model="ywInfo.yts"/>
            个阳台，其中
            <ht-input v-model="ywInfo.fbyts"/>
            个阳台为封闭式，
            <ht-input v-model="ywInfo.kfyts"/>
            个阳台为非封闭式。阳台是否封闭以规划设计文件为准。
        </p>

        <h3>第四条 抵押情况</h3>
        <p>

            与该商品房有关的抵押情况为
            <ht-radio-group :items="['抵押','未抵押']" v-model="ywInfo.qlxc1"/>
        </p>
        <p>

            抵押类型：
            <ht-input v-model="ywInfo.dylx1"/>
            ，抵押人：
            <ht-input v-model="ywInfo.dyr1"/>
        </p>
        <p>

            抵押权人：
            <ht-input v-model="ywInfo.dyqr1"/>
            ，抵押登记机构：
            <ht-input v-model="ywInfo.dydjbm1"/>
        </p>
        <p>

            抵押登记日期：
            <ht-input v-model="ywInfo.dydjrq1"/>
            ，债务履行期限：
            <ht-input v-model="ywInfo.zwlxqx1"/>
        </p>
        <p>

            抵押类型：
            <ht-input v-model="ywInfo.dylx1"/>
            ，抵押人：
            <ht-input v-model="ywInfo.dyr1"/>
        </p>
        <p>

            抵押权人：
            <ht-input v-model="ywInfo.dyqr1"/>
            ，抵押登记机构：
            <ht-input v-model="ywInfo.dydjbm1"/>
        </p>
        <p>

            抵押登记日期：
            <ht-input v-model="ywInfo.dydjrq1"/>
            ，债务履行期限：
            <ht-input v-model="ywInfo.zwlxqx1"/>
        </p>
        <p>抵押权人同意该商品房转让的证明及关于抵押的相关约定见附件三</p>

        <h3>第五条 房屋权利状况承诺</h3>
        <p>

            1．出卖人对该商品房享有合法权利；
        </p>
        <p>

            2．该商品房没有出售给除本合同买受人以外的其他人；
        </p>
        <p>

            3．该商品房没有司法查封或其他限制转让的情况；
        </p>
        <p>

            4．
            <ht-input v-model="ywInfo.qlxcqt" min-width="250"/>
        <p>

            5．
            <ht-input v-model="ywInfo.qlxcqt1" min-width="250"/>
        </p>

        <p>

            如该商品房权利状况与上述情况不符，导致不能完成本合同登记备案或房屋所有权转移登记的，买受人有权解除合同。买受人解除合同的，应当书面通知出卖人。
            出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，
            按照
            <ht-input v-model="ywInfo.wyjbl"/>
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息。给买受人造成损失的，
            由出卖人支付
            <ht-radio-group :items="['已付房价款一倍','买受人全部损失']" v-model="ywInfo.wyjzffs"/>
            的赔偿金。
        </p>

    </div>
</template>

<script>
    import HtInput from '../components/HtInput'
    import HtRadioGroupInput from '../components/HtRadioGroupInput'
    import HtRadioGroup from '../components/HtRadioGroup'
    import {syqhqfsItems, zhlxItems, ghytItems} from '../zdb'

    export default {
        name: "chapter2",
        components: {HtInput, HtRadioGroupInput, HtRadioGroup},
        props: {
            value: Object,
            ywInfo: Object
        },
        data() {
            return {
                syqhqfsItems,
                zhlxItems,
                ghytItems,
                zhlx: '不动产权证书号'
            }
        },
        computed: {
            htnr: {
                get() {
                    return this.value
                },
                set(val) {
                    this.$emit('input', val)
                }
            }
        },
        methods: {}

    }
</script>

<style scoped>
    p {
        text-indent: 2em;
        line-height: 2.5em;
        margin-bottom: 0;
    }
    h3{
        margin-bottom: 20px;
        margin-top: 4px;
    }

</style>
