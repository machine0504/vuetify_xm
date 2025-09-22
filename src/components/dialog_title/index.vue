<template>
    <div class="modules-div bit-dialogtitle" v-if="show">
        <v-dialog v-model="dialog" width="600px" persistent>
            <v-card>
                <v-card-title>
                    <span class="text-h5">办理须知</span>
                </v-card-title>
                <template v-if="name == 'lhrcx'">
                    <v-card-text>
                        <p style="text-indent: 28px">
                            一、查询结果仅为在此查询时间《铜陵不动产登记信息管理平台》记载的不动产登记信息，查询范围：铜陵市铜官区、郊区。
                        </p>
                        <p style="text-indent: 28px">
                            二、符合条件的利害关系人可以申请查询有利害关系的不动产登记结果。
                        </p>
                        <p style="text-indent: 28px">
                            三、不收取任何费用。
                        </p>
                        <p style="text-indent: 28px">
                            四、特别说明：本查询结果与不动产登记簿记载不一致的，以不动产登记簿为准，如对查询结果有异议、请至不动产登记中心窗口查询复核和反馈。
                        </p>
                        <p style="text-indent: 28px">
                            五、申请人对不动产信息规定已充分了解，并承诺对查询结果负有保密义务，不对外泄露，不得修改变更查询结果的内容，不进行不正当使用。
                        </p>
                    </v-card-text>
                </template>
                <template v-else>
                    <v-card-text>
                        <p style="text-indent: 28px">
                            欢迎使用“铜陵市互联网+不动产服务一体化平台”，本平台提供铜陵市不动产登记在线申请服务，您在仔细阅读并同意以下须知内容后，方可申请相关业务。
                        </p>
                        <p style="text-indent: 28px">
                            一、线上申请采取实名制，需要满足下列基本条件：申请人须为年满十八周岁，具有完全民事行为能力的中国公民，身份证明为有效中国居民身份证；申请登记的不动产位于铜陵市；智能身份认证录音录屏时须使用标准普通话；按照平台系统提示完成申报操作，及时在线缴纳相关税费，避免申报失败，影响个人信用。
                        </p>
                        <p style="text-indent: 28px">
                            二、申请人对提交的业务登记申请信息和材料进行真实性承诺。业务登记申请信息和材料包括系统自动提取的不动产相关信息、通过申请人授权获取的外部门共享信息和电子证照、由申请人填写的相关申请信息和扫描上传的必要材料以及根据以上信息生成的不动产登记申请书、询问表、合同等格式化电子文件，经全部申请人在线核对确认同意后一并提交。申请人如对提取的信息和外部门共享信息有疑义或发现有明显错误的，请到线下窗口办理，并向不动产登记机构反馈情况。
                        </p>
                        <p style="text-indent: 28px">
                            三、申请人通过实名认证账号，使用身份要素进行的操作、发出的指令视为申请人本人做出，提交的申请登记事项视为申请人真实意思表示。因申请人原因造成的账户、密码等信息被冒用、盗用或非法使用、错误操作的，以及申请人委托他人代为操作或委托他人账号代为录入并提交登记申请的，由此引起的风险和损失由申请人自行承担。
                        </p>
                        <p style="text-indent: 28px">
                            四、申请人通过实名认证账号提交登记申请电子件，对电子件中所有电子材料和申报信息的真实性、完整性、准确性、合法性、有效性负责。提供虚假信息、隐瞒真实情况、使用伪造、变造材料造成的不利后果及法律责任均由申请人承担。
                        </p>
                        <p style="text-indent: 28px">
                            五、申请人需一致同意遵守平台业务办理规则，认可不动产登记机构以及并行办理部门对登记申请电子件进行网上审核、网上反馈和网上退回，同意铜陵市不动产登记机构确定的业务办理时限，承担审核不合格等一切后果。
                        </p>
                        <p style="text-indent: 28px">
                            六、申请人可以在平台PC端和皖事通（“不动产服务一体化平台”）手机APP中个人办件进度查询中查看办理进度。在不动产登记机构以及并行申请办理部门网上受理前，申请人需要撤销登记申请事项的，可以登录账号后删除对应业务件。在不动产登记机构以及并行办理部门网上受理后，不动产登记机构记载不动产登记簿（即登簿）前，申请人需要撤销登记申请的，须全部申请人携带个人有效身份证到不动产所在的铜陵市不动产登记机构以及并行办理部门线下窗口提出书面撤销申请。
                        </p>
                        <p style="text-indent: 28px">
                            七、不动产登记机构在本次申请登记事项登簿后，根据规定需要收回的原不动产权证书证明，同时在不动产登记机构门户网站公告作废，不再收回。原不动产权证书证明公告作废。不动产权利人可登录皖事通（“不动产服务一体化平台”）手机APP领取本次申请登记事项的不动产登记电子证照，与纸质不动产权证书证明具有同等法律效力。
                        </p>
                        <p style="text-indent: 28px;">
                            八、平台提供受理凭证下载、打印功能。选择自行领证的，请在收到领证短信后携带原不动产权证书证明和有效身份证原件到不动产所在地的不动产登记机构及时领取，涉及转移登记的税务部门完税凭证（代开发票）一并领取。
                        </p>
                        <p style="text-indent: 28px">
                            九、平台提供证书（证明）免费邮寄服务。选择邮寄领证的，请将原不动产权证书证明送交或邮寄不动产所在地的铜陵市不动产登记机构发证窗口。
                        </p>
                        <p style="text-indent: 28px">
                            十、涉及无（限制）民事行为能力、无有效中国居民身份证、现役军人、政策性住房、委托代理、土地使用权划拨转出让以及税收争议等特殊情况的，请到不动产所在地的不动产登记服务大厅现场办理。
                        </p>
                        <p style="text-indent: 28px">
                            铜陵市各中心服务窗口地址及联系电话：
                        </p>
                        <p style="text-indent: 28px">
                            1、铜陵市政务服务中心不动产登记窗口：地址：安徽省铜陵市铜官区湖东路666号二楼，电话：0562-5823006；
                        </p>
                        <p style="text-indent: 28px">
                            2、铜陵市不动产登记中心义安区分中心窗口：地址：安徽省铜陵市义安区顺安镇临津苑C区义安区政务服务中心，电话：0562-8816030；
                        </p>
                        <p style="text-indent: 28px">
                            3、枞阳县不动产登记中心服务窗口：地址：安徽省铜陵市枞阳县浮山路2号枞阳县政务服务中心，电话：0562-2976780）。
                        </p>
                    </v-card-text>
                    <v-card-title>
                        <span class="text-h5">办理流程</span>
                    </v-card-title>
                    <template v-if="name == 'clfzy'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                转出方（卖方）其中一人（发起人）选择房产进行申请-->发起人填写信息和上传材料-->共有人填写信息和上传材料（无共有人忽略此步）-->全部转入方（买方）填写信息和上传材料-->文件在线签署-->发起人提交业务-->缴纳税费
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、不动产登记申请书（在线电子签署可自动生成）；
                            </p>
                            <p style="text-indent: 28px">
                                2、买卖双方身份证明（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                3、不动产权属证书(可支持获取安徽省内电子证照)；
                            </p>
                            <p style="text-indent: 28px">
                                4、买卖合同(在线电子签署可自动生成)。
                            </p>
                            <p style="text-indent: 28px">
                                5、涉税材料（户口簿（全页），结婚证，监护证明（出生医学证明）均可支持获取安徽省内电子证照））。
                            </p>
                        </v-card-text>
                    </template>
                    <template v-if="name == 'clfzx'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                发起人选择房产进行申请-->发起人填写信息和上传材料-->共有人确认信息和上传材料（无共有人忽略此步）-->文件在线签署-->发起人提交业务
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、申请人身份证（可支持获取安徽省内电子证照，包括共有人的身份证）；
                            </p>
                            <p style="text-indent: 28px">
                                2、放弃不动产权属的声明；
                            </p>
                            <p style="text-indent: 28px">
                                3、灭失证明材料（拆迁协议等）；
                            </p>
                            <p style="text-indent: 28px">
                                4、不动产权属证书(可支持获取安徽省内电子证照)；
                            </p>
                            <p style="text-indent: 28px">
                                5、现场照（清晰的半身照）
                            </p>
                        </v-card-text>
                    </template>
                    <template v-if="name == 'bzhz'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                产权人选择房产进行申请-->填写信息和上传材料-->发起人提交业务
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、不动产登记申请书（在线电子签署可自动生成）；
                            </p>
                            <p style="text-indent: 28px">
                                2、申请人身份证（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                3、不动产权证书或不动产登记证明（换证时提供，可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                4、遗失、灭失书面声明书（针对补证的情况，在线电子签署可自动生成）。
                            </p>
                        </v-card-text>
                    </template>
                    <template v-if="name == 'dy'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                抵押人其中一人（发起人）选择房产进行申请-->发起人填写信息和上传材料-->抵押权人填写信息和上传材料-->所有抵押人核验信息-->文件在线签署-->抵押权人提交业务
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、不动产登记申请书（在线电子签署可自动生成）；；
                            </p>
                            <p style="text-indent: 28px">
                                2、申请人身份证明（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                3、不动产权属证书（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                4、主债权合同和抵押合同（原件，必要）。
                            </p>
                        </v-card-text>
                    </template>
                    <template v-if="name == 'dybg'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                抵押人其中一人（发起人）选择房产进行申请-->发起人填写变更后的抵押信息和上传材料-->抵押权人填写信息和上传材料-->所有抵押人核验信息-->文件在线签署-->抵押权人提交业务
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、不动产登记申请书（在线电子签署可自动生成）；
                            </p>
                            <p style="text-indent: 28px">
                                2、申请人身份证（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                3、不动产登记证明（抵押人单方申请的除外，可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                4、根据登记原因的不同，分别提交:
                            </p>
                            <p style="text-indent: 56px">
                                A.身份变更的材料；
                            </p>
                            <p style="text-indent: 56px">
                                B.坐落变更的材料；
                            </p>
                            <p style="text-indent: 56px">
                                C.其他约定相关变更内容的协议；
                            </p>
                            <p style="text-indent: 56px">
                                D.最高额抵押权变为一般抵押权的，提交最高额抵押权担保的债权已确定的材料；
                            </p>
                            <p style="text-indent: 56px">
                                E.不动产权属证书和变更后的抵押合同；
                            </p>
                            <p style="text-indent: 56px">
                                F.禁止或者限制转让抵押不动产的约定变更的材料；
                            </p>
                            <p style="text-indent: 28px">
                                5.因抵押权顺位、被担保债权数额、最高债权额、担保范围、债务履行期限发生变更等，对其他抵押权人产生不利影响的，提交其他抵押权人的书面同意文件。
                            </p>
                        </v-card-text>
                    </template>
                    <template v-if="name == 'clfgm'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                产权人搜索房产进行申请-->填写信息和上传材料-->发起人提交业务
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、不动产登记申请书（在线电子签署可自动生成）；
                            </p>
                            <p style="text-indent: 28px">
                                2、申请人身份证（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                3、不动产权证书（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                4、变更证明材料；
                            </p>
                        </v-card-text>
                    </template>
                    <template v-if="name == 'clfgw'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                产权人选择房产进行申请-->填写信息和上传材料-->发起人提交业务
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、不动产登记申请书（在线电子签署可自动生成）；
                            </p>
                            <p style="text-indent: 28px">
                                2、申请人身份证（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                3、不动产权证书（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                4、变更证明材料；
                            </p>
                        </v-card-text>
                    </template>
                    <template v-if="name == 'jgzzydj'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                转入方其中一人（发起人）搜索房产进行申请-->发起人填写信息和上传材料-->共有人填写信息和上传材料（无共有人忽略此步）-->文件在线签署-->发起人提交业务-->缴纳税费
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、不动产登记申请书（在线电子签署可自动生成）；
                            </p>
                            <p style="text-indent: 28px">
                                2、经公证继承方身份证明（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                3、不动产权属证书(可支持获取安徽省内电子证照)；
                            </p>
                            <p style="text-indent: 28px">
                                4、转入方询问笔录（在线电子签署可自动生成;
                            </p>
                            <p style="text-indent: 28px">
                                5、公证书，现场照。
                            </p>
                        </v-card-text>
                    </template>
                    <template v-if="name == 'jzqdj'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                不动产所有人方其中一人（发起人）进行申请-->发起人填写信息和上传材料-->共有人填写信息和上传材料（无共有人忽略此步）-->全部居住权人方填写信息和上传材料-->文件在线签署-->发起人提交业务
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、不动产登记申请书（在线电子签署可自动生成）；
                            </p>
                            <p style="text-indent: 28px">
                                2、不动产所有人与居住权人的身份证明（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                3、不动产权属证书(可支持获取安徽省内电子证照)；
                            </p>
                            <p style="text-indent: 28px">
                                4、询问笔录（在线电子签署可自动生成）;
                            </p>
                            <p style="text-indent: 28px">
                                5、居住权合同，现场照。
                            </p>
                        </v-card-text>
                    </template>
                    <template v-if="name == 'zxspf'">
                        <v-card-text>
                            <p style="text-indent: 28px">
                                不动产预告转入方其中一人（发起人）进行申请-->发起人填写信息和上传材料-->共有人填写信息和上传材料（无共有人忽略此步）-->文件在线签署-->发起人提交业务
                            </p>
                        </v-card-text>
                        <v-card-title>
                            <span class="text-h5">收件材料</span>
                        </v-card-title>
                        <v-card-text>
                            <p style="text-indent: 28px">
                                1、不动产登记申请书（在线电子签署可自动生成）；
                            </p>
                            <p style="text-indent: 28px">
                                2、不动产预告转入方身份证明（可支持获取安徽省内电子证照）；
                            </p>
                            <p style="text-indent: 28px">
                                3、不动产权属证书(可支持获取安徽省内电子证照)；
                            </p>
                            <p style="text-indent: 28px">
                                4、询问笔录（在线电子签署可自动生成）;
                            </p>
                            <p style="text-indent: 28px">
                                5、申请表、预告注销协议，现场照。
                            </p>
                        </v-card-text>
                    </template>
                </template>
                <v-card-title>
                    <span class="text-h5">本人已阅读上述《办理须知》，知悉并同意须知内容，自愿使用在线申请服务，承担相应风险和法律责任。</span>
                </v-card-title>
                <div class="wrap_btn">
                    <div class="wrap_agree">
                        <template v-if="time > 0">
                            <v-btn color="success" disabled>
                                我已知晓同意{{ time }}s
                            </v-btn>
                        </template>
                        <template v-else>
                            <v-btn color="success" @click="btnAgree" dark>
                                我已知晓同意
                            </v-btn>
                        </template>
                    </div>
                    <div class="wrap_refuse">
                        <v-btn color="error" @click="btnRefuse" dark>
                            暂不办理业务
                        </v-btn>
                    </div>
                </div>
            </v-card>
        </v-dialog>
    </div>
</template>
<script>
export default {
    data() {
        return {
            dialog: true,
            show: false,
            path: '',
            name: '',
            time: 10,
        };
    },
    created() {
        let timer = setInterval(() => {
            if (this.time == 0) {
                clearInterval(timer)
            }
            this.time = this.time - 1
        }, 1000);
    },
    methods: {
        btnAgree() {

            // 创建自定义事件
            var event = document.createEvent("HTMLEvents");
            // 初始化testEvent事件
            event.initEvent("dialogBack", false, true);
            event.data = { path: this.path };
            document.querySelector(".bit-dialogtitle").remove();
            // 触发自定义事件
            window.dispatchEvent(event);
            this.show = false
        },
        btnRefuse() {
            this.show = false
        }
    }
};
</script>
<style lang="scss" scoped>
.modules-content {
    margin-top: 4px;
    margin-bottom: 8px;
    position: relative;
}

.tip-span {
    padding: 0 8px;
    font-size: 16px;
    display: inline-block;
    text-indent: 5px;
    color: #F0AD4E;
    line-height: 20px;
}

.add-btn {
    min-width: initial !important;
    padding: 0 !important;
    margin-right: 4px;
}

.del-btn-div {
    width: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-bottom: -16px;
}

.del-btn {
    position: relative;
    right: 9px;
    top: 2px;
    z-index: 1;
    min-width: initial !important;
    padding: 0 !important;
}

.wrap_btn {
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.wrap_refuse {
    margin-bottom: 4px;
}

.wrap_agree {
    margin-bottom: 4px;
}

.autocomplete::v-deep .v-list-item__action {
    display: none !important;
}

.autocomplete::v-deep .v-label {
    transform: none !important;
    margin-top: 3px;
    color: #ff5252 !important;
    font-size: 16px;
    font-weight: bold;
    margin-left: 4px;

}

.autocomplete::v-deep .v-select__selections {
    margin-left: 83px;
}

.autocomplete::v-deep .v-messages__message {
    text-align: left !important;
    font-size: 12px;
}
</style>
