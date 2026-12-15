# Authentication and Login Notes

## 1. Authentication vs Authorisation

**Authentication:** Authentication means verifying who a user is.

Example: A user enters an email and password to log in.

**Authorisation:** Authorisation means checking what an authenticated user is allowed to access.

Example: An admin can delete users, but a normal user cannot.

**Difference:**
- Authentication = Who are you?
- Authorisation = What are you allowed to do?

## 2. Sessions vs JWT

### Sessions

A session stores login information on the server. The browser receives a session ID in a cookie and sends it with future requests.

**Advantage:** The server can invalidate a session when the user logs out.

### JWT (JSON Web Token)

JWT is a signed token containing information (claims) about a user. The server verifies its signature when the token is presented.

**Advantage:** It can be verified without looking up a server-side session on every request.

**Important:** A JWT is not automatically encrypted. Do not put passwords or sensitive information inside it.

## 3. Password Hashing

Passwords should never be stored as plain text.

We use bcrypt to hash passwords before saving them in the database.

Example:

```javascript
const hashedPassword = await bcrypt.hash(password, 12);
```

To verify a password:

```javascript
const isMatch = await bcrypt.compare(password, hashedPassword);
```

- `bcrypt.hash()` creates a password hash.
- `12` is the cost factor.
- `bcrypt.compare()` checks whether the entered password matches the stored hash.
- bcrypt automatically generates a random salt.

## 4. Why Not Store Plain Text Passwords?

If someone gets access to a database containing plain text passwords, they can immediately read the users' passwords.

Hashing helps protect passwords even if the database is exposed.

## 5. HTTPS and TLS

HTTPS protects communication between the browser and server using TLS encryption.

It helps prevent attackers from reading or modifying login information while it travels across the network.

## 6. Secure Login Practices

- Never store plain text passwords.
- Use bcrypt or another suitable password-hashing algorithm.
- Keep database passwords and API keys in environment variables.
- Never commit `.env` files to Git.
- Use HTTPS in production.
- Validate user input.
- Use secure cookie settings when using sessions.
- Never expose secret keys or passwords in frontend code.

## 7. What Happens During Login?

1. User enters their email and password.
2. Server receives the login request over HTTPS.
3. Server finds the user in the database.
4. Server compares the entered password with the stored password hash.
5. If the password matches, the server creates a session or issues a token.
6. The user can access authorised resources.
7. If the password does not match, login is rejected.