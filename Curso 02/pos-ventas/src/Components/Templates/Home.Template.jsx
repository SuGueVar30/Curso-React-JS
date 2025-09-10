import styled from "styled-components";

export function HomeTemplate(){
    return (
        <Container>
            <h2>Home Page</h2>
            <p>Welcome to the Home Page!</p>
        </Container>
    );
}

const Container = styled.div`
    width: 100%;
    height: 100vh;
    min-height: 100vh;
    padding: 20px;
    text-align: center;
`;