<template>
  <v-container>
    <v-row dense>
      <v-col cols="12">
        <v-card elevation="12" v-if="versionType.indexOf('邢台')!=-1" style="padding:8px">
          <v-card-title class="headline" style="text-indent: 48px;">尊敬的用户，欢迎并敬请仔细阅读本协议：</v-card-title>
          <v-card-title class="headline" style="text-indent: 48px;">我们将依据本协议的规定提供服务，本协议具有合同法律效力。您必须完全同意以下所有条款并完成个人资料的填写。您使用本项服务的行为将视为对本协议的认同，并同意接受本协议各项条款的约束。</v-card-title>
          <v-card-subtitle>（1）申请人承诺所提交的申请材料、信息真实、合法、有效，如有不实，由申请人承担一切法律责任。</v-card-subtitle>
          <v-card-subtitle>（2）申请交易事项为申请人真实意思表示，申请人已对交易房屋的客观状态及法律属性全面了解。</v-card-subtitle>
          <v-card-subtitle>（3）出卖人应当就合同重大事项对买受人尽到提示义务。买受人应当审慎签订合同，在签订本合同前，要仔细阅读合同条款，特别是审阅其中具有选择性、补充性、修改性的内容，注意防范潜在的市场风险和交易风险。如遇延期交房纠纷，应按照合同约定的方式履行赔偿。</v-card-subtitle>
          <v-card-subtitle>（4）申请查询房屋交易与产权管理信息的，录入身份信息即可自行在邢台市房屋交易与产权管理中心或房屋交易便民服务点设置的自助打印机上自助打印《房屋交易与产权管理信息查询证明》。</v-card-subtitle>
          <v-card-subtitle>（5）申请房屋交易网签并经备案办结后,申请人可在邢台市房屋交易与产权管理中心或房屋交易便民服务点设置的自助打印机上自助打印房屋交易确认书，也可到邢台市房屋交易与产权管理中心相应服务窗口打印房屋交易网签合同、备案确认书。</v-card-subtitle>
          <v-card-title class="headline dwtitle" style="justify-content: flex-end;">邢台市房屋交易与产权管理中心</v-card-title>
          <v-card-actions>
            <v-row justify="center">
              <v-btn color="#3B94FF" @click="returnpage" width="40%" max-width="300" dark>我已阅读并同意</v-btn>
            </v-row>
          </v-card-actions>
        </v-card>
        <v-card elevation="12" v-else-if="versionType.indexOf('北海')!=-1" style="padding:8px">
          <v-card-title class="headline" style="text-align:center">"北海房管云" APP 用户注册协议</v-card-title>
          <v-card-subtitle>欢迎您使用北海市房地产交易智慧管理平台（“北海房管云”APP,以下简称“本平台”）。在您使用本平台服务之前，请您仔细阅读本用户注册协议（以下简称“本协议”），特别是本协议中规定的所有权利和限制。您一旦注册、登录、使用或以任何方式使用本协议所涉及的相关服务，将视为您同意接受本协议各项条款的约束。如果您不同意本协议中的条款，请不要注册、登录或使用本《协议》相关服务。如您因年龄等因素而不具备完全民事行为能力，请在法定监护人陪同下阅读和判断是否同意本协议。</v-card-subtitle>
          <v-card-title>一、用户注册</v-card-title>
          <v-card-subtitle>（一） 个人用户注册</v-card-subtitle>
          <v-card-subtitle>个人用户注册时应提供真实、准确、完整的个人信息，包括但不限于姓名、身份证号码、电话号码、电子邮箱等。用户注册成功后，将获得一个唯一的账号和密码。</v-card-subtitle>
          <v-card-subtitle>（二）单位用户注册</v-card-subtitle>
          <v-card-subtitle>1. 单位用户应提供真实、准确、完整的单位信息，包括但不限于单位名称、工商注册号、统一社会信用代码、单位地址、法定代表人等信息。</v-card-subtitle>
          <v-card-subtitle>2.单位用户可指定一个或多个管理员账号，管理员帐号由单位法定代表人指定授权，管理本单位其他用户帐号和权限，请单位用户妥善管理帐号特别是管理员帐号。</v-card-subtitle>
          <v-card-subtitle>用户需自行配备上网设备并承担上网所需网络费用。</v-card-subtitle>
          <v-card-title>二、用户使用规则</v-card-title>
          <v-card-subtitle>（一）用户在使用本平台的服务时，必须向本平台提供准确的个人资料，如个人资料有任何变动，必须及时更新。因用户提供个人资料不准确、不真实而引发的一切后果由用户承担。</v-card-subtitle>
          <v-card-subtitle>（二）用户应妥善保管帐号及密码，不应将其帐号、密码转让、出借或以任何脱离用户控制的形式交由他人使用。如用户发现其帐号遭他人非法使用，应立即通知本平台。因黑客行为或用户的保管疏忽导致帐号、密码遭他人非法使用，本平台不承担任何责任。</v-card-subtitle>
          <v-card-subtitle>（三）用户应当为自身注册帐户下的一切行为负责，如果由于用户的<span style="color:#3B94FF">故意或过失等个人原因</span>导致帐号和密码脱离用户控制，由此导致的针对用户、接入平台或任何第三方造成的损害，用户将承担全部责任。本平台不承担责任。</v-card-subtitle>
          <v-card-subtitle>（四）用户在使用本平台服务过程中，必须遵循以下原则：</v-card-subtitle>
          <v-card-subtitle>1.遵守中华人民共和国相关法律法规；</v-card-subtitle>
          <v-card-subtitle>2.遵守所有与本平台有关的协议、规定和程序；</v-card-subtitle>
          <v-card-subtitle>3.不得发布虚假信息、或通过其他手段进行虚假交易；</v-card-subtitle>
          <v-card-subtitle>4.不得侵犯本平台的专利权、著作权、商标权、名誉权或其他任何合法权益；</v-card-subtitle>   
          <v-card-subtitle>5.不得利用本平台提供的服务进行任何不利于本平台的行为；</v-card-subtitle>   
          <v-card-subtitle>6.如发现任何非法使用用户帐号或帐号出现安全漏洞的情况，应立即通告本平台；</v-card-subtitle>   
          <v-card-subtitle>7.如用户在使用本平台提供的服务时违反任何上述规定，本平台有权要求用户改正或直接采取一切必要的措施（包括但不限于直接屏蔽相关链接、删除相关信息或直接停止提供服务，且无须提前通知用户或征得用户的同意）以减轻用户不当行为造成的影响，<span style="color:#3B94FF">因此而造成的一切损失由用户承担</span>。</v-card-subtitle>    
          <v-card-title>三、知识产权</v-card-title>   
          <v-card-subtitle>（一） 本平台所包含的所有内容，包括但不限于文字、图片、标识、图标、按钮、程序、软件、代码、音频、视频、电影、漫画、动画等，均受中华人民共和国相关法律法规保护。</v-card-subtitle>        
          <v-card-subtitle>（二）未经本平台或相关权利人书面同意，用户不得以任何方式复制、传播、使用、修改、翻译、出售、分发、出版、展示、公开发表、引用、逆向工程、反汇编等。</v-card-subtitle>    
          <v-card-title>四、隐私保护</v-card-title>    
          <v-card-subtitle>（一）本平台将采取安全措施保护用户的个人（单位）信息安全，具体内容请参考本平台的隐私政策。详见附件一。</v-card-subtitle>
          <v-card-subtitle>（二）用户在本平台所提供的服务中涉及到的个人信息，均应当遵守中华人民共和国相关法律法规及本平台的隐私政策。用户应当自行承担因其个人信息被泄露而产生的任何后果，本平台不承担任何责任。</v-card-subtitle>    
          <v-card-title>五、不可抗力及免责条款</v-card-title> 
          <v-card-subtitle>（一）用户理解并同意，在使用本服务的过程中可能会遇到不可抗力因素，使本服务受到影响。不可抗力是指不能预见、不能克服并不能避免且对一方或双方造成重大影响的客观事件，包括但不限于自然灾害（如地震、洪灾等）以及社会事件如罢工、战争、动乱、政府行为等。</v-card-subtitle>
          <v-card-subtitle>（二）因下列原因导致本平台无法正常提供服务，本平台在法律允许的范围内免于承担责任：</v-card-subtitle>
          <v-card-subtitle>1．用户设备出现故障的。</v-card-subtitle>    
          <v-card-subtitle>2．本平台系统停机维护或升级。</v-card-subtitle>  
          <v-card-subtitle>3．发生本条第（一）款所述的不可抗力事件。</v-card-subtitle>  
          <v-card-subtitle>4．因病毒、木马、黑客攻击、网络拥堵、系统不稳定、通讯故障、电力故障、第三方服务瑕疵等原因。</v-card-subtitle>
          <v-card-subtitle>（三）本平台不保证以下事项：</v-card-subtitle>      
          <v-card-subtitle>1．本平台的服务满足所有用户的全部使用要求或期望；</v-card-subtitle>    
          <v-card-subtitle>2．本平台的服务不受干扰，及时、安全、可靠或不出现错误；</v-card-subtitle>   
          <v-card-subtitle>3．用户资料遭到未授权的使用或修改；</v-card-subtitle>    
          <v-card-subtitle>4．其他与本平台的服务相关的事宜。</v-card-subtitle>  
          <v-card-title>六、协议修改</v-card-title> 
          <v-card-subtitle>本平台有权随时修改本协议的内容，修改后的协议自在本平台公布之时起生效。用户应及时关注本协议的任何变更，如不同意本协议的任何修改，应立即停止使用本平台服务。</v-card-subtitle>  
          <v-card-title>七、协议终止</v-card-title> 
          <v-card-subtitle>（一）用户有权随时停止使用本APP的服务。</v-card-subtitle>    
          <v-card-subtitle>（二）本平台有权在以下情况下终止本协议：</v-card-subtitle>   
          <v-card-subtitle>1.用户违反本协议的任何规定；</v-card-subtitle>    
          <v-card-subtitle>2.用户以欺诈、虚假、非法手段使用本平台服务；</v-card-subtitle>  
          <v-card-subtitle>3. 用户存在危害本平台服务安全或者侵犯其他用户合法权益的行为；</v-card-subtitle>    
          <v-card-subtitle>4.用户提供的个人信息不真实、不准确或不完整；</v-card-subtitle>  
          <v-card-subtitle>5.用户使用本平台服务从事违法活动或者其他违反国家法律法规、公序良俗的行为。</v-card-subtitle>  
          <v-card-subtitle>（三）协议终止后，本平台有权删除用户的注册信息及其他与用户相关的任何信息，用户应立即停止使用本平台的服务。</v-card-subtitle>  
          <v-card-title>八、争议解决</v-card-title>
          <v-card-subtitle>（一）本协议的签订、履行和解释均适用中华人民共和国法律。</v-card-subtitle>   
          <v-card-subtitle>（二）若用户和本平台之间发生任何争议，应首先通过友好协商解决；协商不成的，可向本平台所在地的人民法院提起诉讼。</v-card-subtitle>   
          <v-card-title>九、其他</v-card-title>
          <v-card-subtitle>（一）本协议构成用户和本平台之间的完整协议，取代所有先前的口头或书面协议</v-card-subtitle>   
          <v-card-subtitle>（二）如本协议任何条款被判定为无效或不可执行，该条款应从本协议中删除，但不影响其他条款的有效性和可执行性。</v-card-subtitle>  
          <v-card-subtitle>（三）本协议的所有条款均适用于个人用户和单位用户。</v-card-subtitle>   
          <v-card-title>附件一：隐私政策</v-card-title>
          <v-card-subtitle>首先，我们感谢您使用“北海房管云”APP。我们致力于保护您的隐私权，并遵守适用的隐私保护法律法规。本隐私政策解释我们如何收集、使用、存储和保护您的个人信息，以及您与我们分享这些信息的相关权利。</v-card-subtitle> 
          <v-card-subtitle>一、收集个人信息的范围</v-card-subtitle> 
          <v-card-subtitle>当您使用“北海房管云”APP时，我们可能会收集以下信息：个人信息：例如您的姓名、身份证号码、电话号码、电子邮件地址等；财务信息：例如您的银行账户信息、信用卡信息等；不动产信息：例如您所持有的不动产的地址、所有权证明等；交易信息：例如您的交易记录、交易金额等。</v-card-subtitle> 
          <v-card-subtitle>二、个人信息的使用</v-card-subtitle> 
          <v-card-subtitle>我们仅在以下情况下使用您的个人信息：为您提供我们的服务；处理您的交易请求，并为您提供相关的交易信息；联系您，以回答您的提问或处理您的投诉；改善我们的服务，例如通过分析我们的用户如何使用我们的服务来改进我们的服务；遵守适用的法律法规或法律程序的要求；在必要的情况下，保护我们的用户、我们或其他人的合法权益。</v-card-subtitle> 
          <v-card-subtitle>三、个人信息的存储和保护</v-card-subtitle> 
          <v-card-subtitle>我们会采取适当的技术和组织措施来保护您的个人信息。我们会采取合理的措施来防止个人信息的丢失、滥用、未经授权的访问、披露、更改和破坏。我们只会在必要的情况下保留您的个人信息，并且只会保留必要的时间。</v-card-subtitle> 
          <v-card-subtitle>四、未成年人信息保护</v-card-subtitle> 
          <v-card-subtitle>我们的产品或服务主要面向成年人。没有父母或监护人的同意，未成年人不得创建自己的用户账户。如您是未成年人，请在监护人的陪同下阅读本隐私政策，且确保您在监护人同意后使用我们的服务。如我们发现在未事先获得可证实的监护人同意的情况下已收集未成年人的个人信息，我们将尽快删除相关数据。</v-card-subtitle> 
          <v-card-subtitle>五、个人或单位信息共享、转让、披露</v-card-subtitle> 
          <v-card-subtitle>1、共享</v-card-subtitle> 
          <v-card-subtitle>除本平台外，我们不会向第三方出售、出租或分享您的个人信息，但以下情况除外：</v-card-subtitle> 
          <v-card-subtitle>（1）获得您的明确同意；</v-card-subtitle> 
          <v-card-subtitle>（2）在法定情形下的共享：我们可能会根据法律法规规定、诉讼、仲裁解决需要，或按行政、司法机关依法提出的要求，对外共享您的用户信息；</v-card-subtitle> 
          <v-card-subtitle>（3）为了给您提供更好的服务，我们可能会向区或市大数据局指定合作平台或其他政务部门共享您的用户信息；</v-card-subtitle> 
          <v-card-subtitle>为了促成办理服务或协助解决争议，某些情况下只有共享您的用户信息，才能促成办理或处理您与他人的纠纷或争议。我们需要与第三方共享您的个人信息，以便为您提供我们的服务；我们需要与第三方共享您的个人信息，以符合适用的法律法规或法律程序的要求。</v-card-subtitle> 
          <v-card-subtitle>2、转让</v-card-subtitle> 
          <v-card-subtitle>未经您同意，我们不会将您的用户信息转让给任何单位、组织和个人。</v-card-subtitle> 
          <v-card-subtitle>3、披露</v-card-subtitle> 
          <v-card-subtitle>未经您同意，我们不会与任何无关第三方披露您的信息。但我们可能将您的信息与我们的关联单位、第三方服务提供商、承包商及代理分享，仅用作下列用途，提供“信息收集范围”“信息使用”中的相应功能或服务所必需。</v-card-subtitle> 
          <v-card-subtitle>（1）履行我们在服务协议或本隐私政策中的义务和行使我们的权利</v-card-subtitle> 
          <v-card-subtitle>（2）如我们与任何上述第三方分享您的信息，我们将努力确保第三方在使用您的信息时遵守本声明及我们要求其遵守的其他适当的保密和安全措施。</v-card-subtitle> 
          <v-card-subtitle>（3）随着我们业务的持续发展，我们以及我们的关联单位有可能进行合并、收购、资产转让或类似的交易，您的信息有可能作为此类交易的一部分而被转移。我们将遵守相关法律法规的要求，确保信息在转移时的机密性，以及变更后继续履行相应责任和义务。</v-card-subtitle> 
          <v-card-subtitle>六、您的权利</v-card-subtitle> 
          <v-card-subtitle>您有权要求我们查询、更正、删除您的个人信息，以及限制我们对您个人信息的使用和公开。您也有权要求我们向您提供您的个人信息的副本。</v-card-subtitle> 
          <v-card-subtitle>七、隐私政策的变更</v-card-subtitle> 
          <v-card-subtitle>我们有权随时更新本隐私政策。我们会在我们的网站上发布更新的隐私政策。如果您继续使用我们的服务，则表示您同意更新的隐私政策。</v-card-subtitle> 
          <v-card-subtitle>八、联系我们</v-card-subtitle> 
          <v-card-subtitle>如果您对本协议或本服务有意见或建议，可通过电话：0779-2031048与我们取得联系。</v-card-subtitle> 
          <v-card-actions>
            <v-row justify="center">
              <template v-if="time>0">
                <v-btn color="#3B94FF" @click="returnpage" width="40%" max-width="300" disabled>我已阅读并同意{{time}}s</v-btn>
              </template>
              <template v-else>
                <v-btn color="#3B94FF" @click="returnpage" width="40%" max-width="300" dark>我已阅读并同意</v-btn>
              </template>
            </v-row>
          </v-card-actions>
        </v-card>
         <v-card elevation="12" v-else style="padding:8px">
          <v-card-title class="headline">第一条</v-card-title>
          <v-card-subtitle>欢迎您进入不动产登记交易税收一体化平台，我们将为您提供安全、便捷的线上申请服务。为了能顺利使用本系统，请您仔细阅读本须知。</v-card-subtitle>
          <v-card-title class="headline">第二条</v-card-title>
          <v-card-subtitle>
            线上办理房屋买卖转移登记需要满足以下条件：1、房屋没有处于抵押状态，且未被法院查封。
            2、买卖双方均为具有完全民事行为能力的成年人。3、购房人不需享受拆迁税收减免政策。
            4、水、电、气、有线电视的欠费由房屋出卖方承担；税款支付事宜由当事人自行协商，可由当事人一方或买卖双方分开交纳，支付前请确保账户已开通网上大额支付服务功能。
          </v-card-subtitle>
          <v-card-title class="headline">第三条</v-card-title>
          <v-card-subtitle>
            线上办理流程: （1）卖方填写合同信息并提交给房屋共有人确认（2）卖方把合同信息在线分享给买方
            （3）买方补充合同信息并提交给房屋共有人确认后告知卖方（4）卖方网上提交申请（5）房产、税务、不动产进行并行审核，审核结果将由短信通知
            （6）买方将购房款转入资金监管账户（7）买卖双方在线缴纳税、费、资金（8）登记机构登簿、制证、发证（9）其中一位当事人当面签收证书。
          </v-card-subtitle>
          <v-card-title class="headline">第四条</v-card-title>
          <v-card-subtitle>在提交申请时，您应对上传的信息和申请材料的真实性、合法性和有效性负责。对提供虚假信息、使用伪造、编造材料的,审核机构有权撤销本次申请，并作为个人失信记录予以记载，并由申请人承担法律责任和经济责任。</v-card-subtitle>
          <v-card-title class="headline">第五条</v-card-title>
          <v-card-subtitle>审核通过后请您仔细核对缴款明细项，确认并缴费将正式进入登簿、制证环节，无法撤销本次网办业务。</v-card-subtitle>
          <v-card-actions>
            <v-row justify="center">
              <v-btn color="#3B94FF" @click="returnpage" width="40%" max-width="300" dark>我已阅读并同意</v-btn>
            </v-row>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
    data(){
        return{
          versionType:window.baseConfig.versionType,
          //倒计时
          time:10,
        }
    },
    created(){
				let timer=setInterval(() => {
					if(this.time==0){
						clearInterval(timer)
					}
					this.time=this.time-1
				}, 1000);
    },
    methods:{
        returnpage(){
            if(this.$route.query.id==='1'){
                this.$router.replace('/register')
            }else{
                this.$router.replace('/unitregister')
            }
        }
    }
}
</script>
<style scoped>
p{
  text-indent: 16px;
}
.dwtitle{
  font-size: 20px !important;
}
.v-card__subtitle{
  padding: 0px !important;
}
</style>