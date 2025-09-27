
import styled from 'styled-components'


const List = styled.ul`
background-color: #0a0e29;
color: white;
font-size: 38px;
font-weight: bold;
font-style: italic;
`

const Link = styled.a`
  color: white;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;


const ArticleList = ({ articles }) => (
  <List>
    {articles.map(({ objectID, url, title }) => (
      <li key={objectID}>
        <Link href={url}>{title}</Link>
      </li>
    ))}
  </List>
);

export default ArticleList;
