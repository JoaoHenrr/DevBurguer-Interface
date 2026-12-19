import { Link as ReactLink } from "react-router-dom";
import styled from "styled-components";

import BackgrondLogin from "../../assets/backgroundlogin1.svg";
import Backgrond from "../../assets/backgroundversion3.svg";

export const Container = styled.div`
        display: flex;
        height: 100vh;
        width: 100vw;
    `;

export const LeftContainer = styled.div`
    background: url('${BackgrondLogin}');
    background-size: cover;
    background-position: center;

    height: 100%;
    width: 100%;
    max-width: 50%;
    
    display: flex;
    align-items: center;
    justify-content: center;

    img {
        width: 60%;
    }
    `;

export const RightContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;

    height: 100%;
    width: 100%;
    max-width: 50%;

    background: url('${Backgrond}');
    background-color: #1e1e1e;

    p {
        color: #fff;
        font-size: 18px;
        font-weight: 800;
        a {
            text-decoration: underline;
        }
    }
    `;

export const Title = styled.h2`
    font-family: "Road Rage", sans-serif;
    font-size: 40px;
    color: #fff;
    font-weight: 400;

    span {
        color: ${props => props.theme.purple};
        font-family: "Road Rage", sans-serif;
    }
    `;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    width: 100%;
    max-width: 400px;
    `;

export const InputContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;

    input {
        width: 100%;
        border: none;
        height: 52px;
        border-radius: 5px;
        padding: 0 16px;
    }

    label {
        font-size: 18px;
        font-weight: 600;
        color: #fff;
    }

    p {
        font-size: 14px;
        line-height: 80%;
        color: ${props => props.theme.darkRed};
        font-weight: 600;
        height: 10px;
    }
    `;

export const Link = styled(ReactLink)`
    text-decoration: none;
    color: #fff;
`