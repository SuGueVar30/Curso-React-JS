import styled, { ThemeProvider } from 'styled-components'
import { GlobalStyles, AppRoutes, SideBar, useThemeStore } from './index'
import { Device } from './Styles/BreackPoints'


function App() {
  const { themeStyle } = useThemeStore();

  return (
    <ThemeProvider theme={ themeStyle }>
      <Container>
        <GlobalStyles />
        <section className='contentSideBar'>
          <SideBar />
        </section>
        <section className='contentMenu'>Menu</section>
        <section className='contentRouters'>
          <AppRoutes />
        </section>
      </Container>
    </ThemeProvider>
  )
}

const Container = styled.main`
  display: grid;
  grid-template-columns: 1fr;
  background-color: #1a1919;
  color: #d6d4d4;

  .contentSideBar {
    display: none;
    background-color: #1d1455ff;
  }
    
  .contentMenu {
    position: absolute;
    width: 100px;
    height: 100px;
    top: 10px;
    left: 10px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background-color: #3c0541ff;
  }
      
  .contentRouters {
    background-color: #052e22ff;
    grid-column: 1;
    width: 100%;
  }

  @media ${Device.tablet} {
    grid-template-columns: 120px 1fr;

    .contentSideBar {
      display: initial;
    }

    .contentMenu {
      display: none;
    }

    .contentRouters {
      grid-column: 2;
    }

  }
`
export default App
