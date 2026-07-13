module.exports = function(app) {

    var Customer = app.models.Customer;

    Customer.findOne({ username: process.env.MONGODB_REGUSER }, (err, users) => {

        if (!users) {
            Customer.create([
                {username: process.env.MONGODB_REGUSER, email: process.env.MONGODB_REGMAIL, password: process.env.MONGODB_REGPASS}
            ], (err, users) => {
                if (err) throw(err);
                
                var Role = app.models.Role;
                var RoleMapping = app.models.RoleMapping;

                RoleMapping.destroyAll();

                Role.findOne({name: 'admin'}, (err, role) => {

                    if (!role) {
                        Role.create({
                            name: 'admin'
                        }, (err, role) => {
                            if (err) throw(err);
                            console.log("New Role: ", role);
            
                            role.principals.create({
                                principalType: RoleMapping.USER,
                                principalId: users[0].id
                            }, (err, principal) => {
                                if (err) throw(err);
                            });
                        });
                    }
                    else {
                        role.principals.create({
                            principalType: RoleMapping.USER,
                            principalId: users[0].id
                        }, (err, principal) => {
                            if (err) throw(err);
                        });                            
                    }
                })
            });
        }
    });
}