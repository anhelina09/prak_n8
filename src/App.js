import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Login } from './components/login.component/login.component.js';
import { MainComponent } from './components/main.component/main.component.js';
import { NotFoundPageComponent } from './components/notFound/notFoundPage.component.js';
import { Registration } from './components/registration.component/registration.component.js';
import { AuthorizedWrapper, NonAuthorizedWrapper } from './components/wrapper/wrapper.component.js';
import { PostPage } from './components/postPage.component/postPage.component.js';
import { AllPostsComponent } from './components/authors.component/allPosts.component.js';

// ПРАВИЛЬНИЙ ІМПОРТ (тепер файл існує)
import { AuthorsComponent } from './components/authors.component/authors.component.js';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NonAuthorizedWrapper />}>
          <Route index element={<MainComponent />} />
          <Route path="posts" element={<AllPostsComponent />} />
          <Route path="posts/:postId" element={<PostPage />} />
          <Route path="authors" element={<AuthorsComponent />} />
        </Route>

        <Route path="/" element={<AuthorizedWrapper />}>
          <Route path="registration" element={<Registration />} />
          <Route path="login" element={<Login />} />
        </Route>

        <Route path="/page-404" element={<NotFoundPageComponent />} />
        <Route path="*" element={<NotFoundPageComponent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
