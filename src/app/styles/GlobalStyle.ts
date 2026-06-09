import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
*{
margin:0;
padding:0;
box-sizing:border-box;
}

html{
scroll-behavior:smooth;
}

body{
font-family: Inter, sans-serif;
background:#F8FAF8;
color:#1F2937;
}

a{
text-decoration:none;
color:inherit;
}

ul{
list-style:none;
}

button{
cursor:pointer;
font-family:inherit;
}

img{
max-width:100%;
display:block;
}
`;