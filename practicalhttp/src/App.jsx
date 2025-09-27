import './App.css';
import axios from 'axios';
import React, { Component } from 'react';
import ArticleList from './components/ArticleList';
import styled from 'styled-components'


const Cover = styled.div`
background-color: #0a0e29;
color: white;
`

axios.defaults.baseURL = "https://hn.algolia.com/api/v1";



class App extends Component {
  state = {
    articles: [],
  };

  async componentDidMount() {
    const response = await axios.get("/search?query=react");
    this.setState({ articles: response.data.hits });
  }

  render() {
    
    return (
      <Cover>
        <ArticleList articles={this.state.articles} /> 
      </Cover>
    );
  }
}

export default App;