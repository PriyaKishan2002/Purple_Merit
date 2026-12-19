
export const sampleUsers = [
  {
    email: 'existing@example.com',
    password: 'Test@1234',
    type: 'existing',
  },
]

export const findUser = (email) =>
  sampleUsers.find(
    (user) => user.email.toLowerCase() === email.trim().toLowerCase()
  )

export const registerUser = (email, password) => {
  const user = {
    email: email.trim().toLowerCase(),
    password,
    type: 'existing',
  }

  sampleUsers.push(user)
  return user
}
//for otp verification use this number 482916