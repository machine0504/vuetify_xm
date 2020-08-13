export default `
@page {
    size: a4;
    margin: 2.5cm 3cm 2.5cm 3cm;
}

@page rotated {
    size: landscape;
}
body{
    font-size: 12pt;
}
.page-break {
    page-break-before: always;
} 
`;
