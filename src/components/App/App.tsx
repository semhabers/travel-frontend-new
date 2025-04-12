import React, { JSX } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Layout from "../Layout/Layout";
import Routing from "../Routing/Routing";

function App(): JSX.Element {
  return (
        <Router>
            <Layout >
                <Routing />
            </Layout>
        </Router>
  );
}

export default App;
