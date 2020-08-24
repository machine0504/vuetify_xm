export default `
@page {
    size: a4;
    margin: 1.5cm 1.5cm 1.5cm 1.5cm;
}

@page rotated {
    size: landscape;
}
body{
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
    display: -webkit-flex;
    display: flex;         
    display: -webkit-box;  
    display: -moz-box;   
    display: -moz-flex;    
    display: -ms-flexbox;
    padding: 0 20px 0 20px;
}

.cell {
    width: 0;
    padding: 10px;
    -webkit-flex: 1;       
    -ms-flex: 1;            
    flex: 1 ;               
    -webkit-box-flex: 1;   
    -moz-box-flex: 1; 
    -webkit-box-flex: 1.0;
    border: black solid 1px;
}
.underline {
    text-decoration: underline;
}
`;
