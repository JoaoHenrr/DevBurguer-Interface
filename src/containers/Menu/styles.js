import { Link } from "react-router-dom";
import styled from "styled-components";
import Background from "../../assets/background2.svg";
import BannerHamburguer from "../../assets/bannerhamburguer.svg";

export const Container = styled.div`
    width: 100%;
    min-height: 100vh;
    background-color: ${props => props.theme.secondWhite};
        background: 
            linear-gradient(
                rgba(255,255,255, 0.5),
                rgba(255,255,255, 0.5)
            ),
        url('${Background}');
`

export const Banner = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 480px;
    width: 100%;
    position: relative;

    background: url('${BannerHamburguer}') no-repeat;
    background-color: ${props => props.theme.mainBlack};
    background-position: center;
    background-size: cover;

    h1 {
        font-family: 'Road Rage', sans-serif;
        font-size: 80px;
        line-height: 60px;
        color: #ffffff;
        position: absolute;
        
        right: 20%;
        top: 30%;

        span {
        display: block;
        color: #fff;
        font-size: 20px;
        }
    }
`

export const BackButton = styled.button`
    position: absolute;
    top: 24px;
    left: 24px;

    background-color: ${props => props.theme.purple};
    color: #ffffff;
    border: none;
    border-radius: 15px;
    padding: 18px 24px;
    font-size: 22px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.2s, transform 0.1s;

    &:hover {
    background-color: ${props => props.theme.secondDarkPurple};
    transform: scale(1.03);
  }
`

export const CategoryMenu = styled.div`
    display: flex;
    justify-content: center;
    gap: 50px;
    margin-top: 30px;
`

export const CategoryButton = styled(Link)`
    text-decoration: none;
    cursor: pointer;
    background: none;
    color: ${props => props.$isActiveCategory ? '#9758a6' : '#696969'};
    font-size: 24px;
    font-weight: 500;
    padding-bottom: 5px;
    line-height: 20px;
    border: none;
    border-bottom: ${props => props.$isActiveCategory && `3px solid ${(props => props.theme.purple)}`};
`;

export const ProductsContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 40px;
    gap: 60px;
    justify-content: center;
    max-width: 1280px;
    margin: 50px auto;
`
