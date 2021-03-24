let fontCss = "@font-face {\n" +
    "    font-family: \"iconfont\";\n" +
    "    src: url('data:application/x-font-woff2;charset=utf-8;base64,d09GMgABAAAAAAL8AAsAAAAABvwAAAKwAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHEIGVgCDBgqBWIFDATYCJAMMCwgABCAFhG0HQhsVBsiemjwpEVjYNQpAASQmYPHwud/nuUleFsEhSVY8fhVhQZEFtFWtE/VVoh5Q2P+/a/pLI7QUO0JSxeR6xy/NSCEJRUJOsdAMco4hAQKk48SIw2kTKJD5luUyxzgf09IEAxpjWBRQoAWSBsIN0xuRPOLqOoFO46LpDkurm8FDAeYF4gnPWcHDCipKlmkX6sTWIj5Doz191G8C+MQ/H38gMQ+SJgNLjx6XOCD/e8fNpKH/v98lJUCIEO5ukLEKFOJ6MnnKIDKaQafSuFxYFSFdFfn/hwtbdf3oHy8RFSjvBothKvG9A3MIvk/+UAIZVBRsA0cXvDZJqkMBAVxzS3erAwe4+0fvl92QOr+XMrB6EJ69Xi/vhZa53eTelf2wZvEg7bnf4WGz8eioxf/kpM10fBz6s6b646O65vx0vbC6LSkRu3e+bj3/d934jg1Fwl9aknume5KWGQzJGMm06Pr6dJZMxGM9Fp01G/IBWrP5KVOv/Y4XY+mxZv/s13bvAr5JbR18Rqu/QP4AtP/YFXikaGNbaSXAlEstxMLenU0etCdCfu7RAuAddH1cPbI5Tmi3RBmSNmPI2s0SC3UVjS5rqNrtoNOKst1dhlAGUTqwbCRA6LeEpNdXZP22iIV6hcaoW1T9GdDpOIKP7DIf71VEsZVhB7L1It6uKgRZmJeobMRcp2SlpoTTWzF18RGUEBvvZsqwgukVK1xdXCJjBBGqyqg0uA1Lkoo0qgrYzmKdjGmZcXFk6kmxdlUGLwcozIrBHBCbXgjPTqUgtD/jNXh/I4zTSWJFF6o23K0wyoUfHEkQK34DsUypbKr6lUdcunASMQyBEJRKhpQGkzCJRIVo05MEmB0Ty3kgrskUB7uRrcrY59WyBwqyOsC9OVLkKHoeOLFdtKk9MYSXJA/LAAA=') format('woff2');\n" +
    "}\n" +
    "\n" +
    ".iconfont {\n" +
    "    font-family: \"iconfont\" !important;\n" +
    "    font-style: normal;\n" +
    "    -webkit-font-smoothing: antialiased;\n" +
    "    -moz-osx-font-smoothing: grayscale;\n" +
    "}\n" +
    "\n" +
    ".icon-checkbox-fill:before {\n" +
    "    content: \"\\e659\";\n" +
    "}\n" +
    "\n" +
    ".icon-checkbox:before {\n" +
    "    content: \"\\e68a\";\n" +
    "}"

export default `
@page {
    size: a4;
    margin: 1.5cm 1.5cm 1.5cm 1.5cm;
}

@page rotated {
    size: landscape;
}

@-moz-document url-prefix() {
/*这段区域的样式代码只在firefox起作用*/
 @page {
   margin: 0 0 0 0;
 }
}

${fontCss}

body{
    -moz-transform:scale(0.8,0.8);
    -moz-transform-origin:center top;
    zoom: 0.8;
    font-size: 12pt;
}
.page-break {
    page-break-before: always;
} 

.page-break span {
    display: none;
}
p {
    padding: 0;
    margin: 0;
    font-size: 12pt;
    font-family: SimSun;
    line-height: 1.5;
    outline: none;
}
.text-indent {
    text-indent: 2rem;
}

h1 {
    padding: 0;
    margin: 0;
    font-size: 42pt;
    font-family: SimSun;
    line-height: 1.5;
    outline: none;
}

h2 {
    padding: 0;
    margin: 0;
    font-size: 36pt;
    font-family: SimSun;
    line-height: 1.5;
    outline: none;
}

h3 {
    padding: 0;
    margin: 0;
    font-size: 26pt;
    font-family: SimSun;
    line-height: 1.5;
    outline: none;
}  

h4 {
    padding: 0;
    margin: 0;
    font-size: 22pt;
    font-family: SimSun;
    line-height: 1.5;
    outline: none;
} 

h5 {
    padding: 0;
    margin: 0;
    font-size: 18pt;
    font-family: SimSun;
    line-height: 1.5;
    outline: none;
} 

h6 {
    padding: 0;
    margin: 0;
    font-size: 14pt;
    font-family: SimSun;
    line-height: 1.5;
    outline: none;
} 

.page-input{
     text-indent: 0;
     font-weight: bold;
}

.page-input > p{
     text-indent: 0;
     font-weight: bold;
}
.table {
     margin: 10px 0 10px 0;
}

.row {
    display: -webkit-box; /* 老版本语法: Safari, iOS, Android browser, older WebKit browsers. */
    display: -moz-box; /* 老版本语法: Firefox (buggy) */
    display: -ms-flexbox; /* 混合版本语法: IE 10 */
    display: -webkit-flex; /* 新版本语法: Chrome 21+ */
    display: flex; /* 新版本语法: Opera 12.1, Firefox 22+ */
    padding: 0 20px 0 20px;
}

.cell {
    width: 0;
    padding: 10px;
   -webkit-flex: 1;       
    -ms-flex: 1;            
    flex: 1;               
    -webkit-box-flex: 1;   
    -moz-box-flex: 1;          
    border: black solid 1px;
}
.underline {
    text-decoration: underline;
}
.sign-img{
    display: inline;
    width: 300px;
    height: 100px;
    vertical-align: top;
}
.qrcode-img {
    display: inline;
    width: 150px;
    height: 150px;
    margin: 0 10px 0 10px;
    vertical-align: bottom;
}
.sign-tip{
    display: none;
}
.print-display-none{
    display: none;
}
.no-border{
    border: none;
}
u {
  word-break: break-word;
}
.sign-qzdwid {
  color: #ffffff;
  font-size: 2px;
}
.fj-img{
   display: inline;
   width: 100%;
   vertical-align: top;
}
.fj-img-delete{
   margin: 0;
   padding: 0;
   padding-left: calc(100% - 40px);
   font-size: 16px;
   font-family: SimSun;
   line-height: 1.5;
   color: red;
}
.color-picsc{
   color: #2ce6a2;
}
`;
