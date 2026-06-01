exports.render = 
    function (req, res) {
        if (req.session.lastVisit){
            console.log(req.session.lastVisit);
        }
        var definitions = [
            {tool: 'MongoDB', definition: 'MongoDB is a Database Management System that is typically used within web development' },
            {tool: 'Express', definition: 'Express is an open source web app framework built on top of Node.js' },
            {tool: 'Angular', definition: 'Angular is a web application framework that can be used to create boiler plate code'},
            {tool: 'Node.js', definition: 'Node.js is an open source cross platform javascript runtime enviornment'}
        ]
        req.session.lastVisit = new Date();
        res.render('index', {
            title: 'Hello, Bryson!',
            header: 'The MEAN Stack',
            theMEANStack: definitions
        });
    }