export default `
@page {
    size: a4;
    margin: 2.54cm 3cm 2.54cm 3cm;
}

@page rotated {
    size: landscape;
}

.page-break {
    page-break-after: always;
    display: inline;
} 
      

.page-break > span {
    display: none;
}

.page-content {
    margin: 0;
    padding: 0;
    font-size: 14pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
}

p {
    padding: 0;
    margin: 0;
    font-size: 14pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
    text-indent: 2rem;
}

h1 {
    padding: 0;
    margin: 0;
    font-size: 32pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
}

h2 {
    padding: 0;
    margin: 0;
    font-size: 21pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
}

h3 {
    padding: 0;
    margin: 0;
    font-size: 17pt;
    font-family: SimSun;
    line-height: 2.25;
    min-height: 1.25rem;
    outline: none;
}  

.page-input{
     text-indent: 0;
}
`;
