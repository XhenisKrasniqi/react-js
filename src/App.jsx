import Header from "./components/Header"
import Numbers from "./components/Numbers"
import TeamMembers from "./components/TeamMembers"
import Test from "./components/test"


function App() {

  return(
    <section> 
      <Header />
      <main>
        <section id="numbers">
          <div className="container">
            <div className="row">
              <div className="col">
                <Numbers iconName="test name" team="development" title="45"/>
              </div>
              <div className="col">
                <Numbers  iconName="test name" team="development 1" title="45"/>
              </div>
              <div className="col">
                <Numbers  iconName="test name 3" team="development 2" title="50"/>
              </div>              
              <div className="col">
                <Numbers  iconName="test name 4" team="development 3" title="23"/>
              </div>
            </div>
          </div>
        </section>
        <section id="team">
          <div className="container">
            <div className="row">
              <div className="col">
                <TeamMembers image="./assests/hero.png" name="xhenis" position="shef" description="bosii i bosit"/>
              </div>
              <div className="col">
                <TeamMembers image="./assests/hero.png" name="xhenis" position="shef" description="bosii i bosit"/>
              </div>              
              <div className="col">
                <TeamMembers image="./assests/hero.png" name="xhenis" position="shef" description="bosii i bosit"/>
              </div>              
              <div className="col">
                <TeamMembers image="./assests/hero.png" name="xhenis" position="shef" description="bosii i bosit"/>
              </div>
            </div>
          </div>
        </section>
      </main>
    </section>

  )


}

export default App
