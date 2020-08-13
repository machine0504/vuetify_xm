export default `
@page {
    size: a4;
    margin: 2.5cm 3cm 2.5cm 3cm;
}

@page rotated {
    size: landscape;
}

.page-break {
    page-break-before: always;
} 
body{
    font-size: 12pt;
}
`;
