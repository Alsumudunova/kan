export const registerUser = (user: {
  fullName: string;
  phone: string;
  password: string;
}) => {
  const users = JSON.parse(
    localStorage.getItem('kan_users') || '[]'
  );

  users.push(user);

  localStorage.setItem(
    'kan_users',
    JSON.stringify(users)
  );
};

export const loginUser = (
  phone: string,
  password: string
) => {
  const users = JSON.parse(
    localStorage.getItem('kan_users') || '[]'
  );

  return users.find(
    (user: any) =>
      user.phone === phone &&
      user.password === password
  );
};