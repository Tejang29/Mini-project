function countActiveUsers(users) {
    return users.reduce((acc, user) => {
        if (user.active) {
            return acc + 1;
        }
        return acc;
    }, 0);
}
