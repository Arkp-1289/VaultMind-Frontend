import { Routes, Route } from 'react-router-dom'
import Home from '../components/Home'
import Login from '../components/userAuth/Login'
import Register from '../components/userAuth/Register'
import ProtectedRoute from '../components/ProtectedRoute'
import UserProfile from '../components/userProfile/UserProfile'
import UserNotes from '../components/userNotes/UserNotes'
import UserVault from '../components/userVault/UserVault'
import SetMasterKey from '../components/userVault/SetMasterKey'
import UpdateMasterKey from '../components/userVault/UpdateMasterKey'
import UpdateProfile from '../components/userProfile/UpdateProfile'
import AddProfile from '../components/userProfile/AddProfile'

const AppRoutes = () => {
  return (
     <Routes>
      <Route path='/home' element={
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      } />
      <Route path='/set-master-key' element={
        <ProtectedRoute>
          <SetMasterKey />
        </ProtectedRoute>
      } />
      <Route path='/view-profile' element={
        <ProtectedRoute>
          <UserProfile />
        </ProtectedRoute>
      } />
      <Route path='/update-profile' element={
        <ProtectedRoute>
          <UpdateProfile />
        </ProtectedRoute>
      } />
      <Route path='/add-profile' element={
        <ProtectedRoute>
          <AddProfile />
        </ProtectedRoute>
      } />
      <Route path='/user-notes' element={
        <ProtectedRoute>
          <UserNotes />
        </ProtectedRoute>
      } />
      <Route path='/user-vault' element={
        <ProtectedRoute>
          <UserVault />
        </ProtectedRoute>
      } />
      <Route path='/set-master-key' element={
        <ProtectedRoute>
          <SetMasterKey />
        </ProtectedRoute>
      } />
      <Route path='/update-master-key' element={
        <ProtectedRoute>
          <UpdateMasterKey />
        </ProtectedRoute>
      } />
      <Route path='/' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='*' element={<Login/>} />
     </Routes>
  )
}

export default AppRoutes