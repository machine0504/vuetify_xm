export default `
@page {
    size: a4;
    margin: 2.5cm 3cm 2.5cm 3cm;
}

@page rotated {
    size: landscape;
}

.page-break {
    page-break-after: always;
    min-height: 0;
} 
      

.page-break > span {
    display: none;
}

.page-content {
    margin: 0;
    padding: 0;
    font-size: 12pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
}

div {
    padding: 0;
    margin: 0;
    font-size: 12pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
}

p {
    padding: 0;
    margin: 0;
    font-size: 12pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
    text-indent: 2rem;
}

h1 {
    padding: 0;
    margin: 0;
    font-size: 42pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
}

h2 {
    padding: 0;
    margin: 0;
    font-size: 36pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
}

h3 {
    padding: 0;
    margin: 0;
    font-size: 26pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
}  

h4 {
    padding: 0;
    margin: 0;
    font-size: 22pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
} 

h5 {
    padding: 0;
    margin: 0;
    font-size: 18pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
} 

h6 {
    padding: 0;
    margin: 0;
    font-size: 14pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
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
`;
