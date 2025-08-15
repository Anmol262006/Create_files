    
    const express = require('express');
    const fs = require('fs');
    const app = express();

    const port = 3000 ; 
    app.use(express.json());
    app.use(express.urlencoded({extended:true}));
    app.set('view engine' , 'ejs');
    
    app.get('/' , (req , res) => {
         fs.readdir('./files',(err , files) => {
        if(err) return res.status(500).send("❌ Unable to read the file");
           res.render('home' , {files:files});
         });
});


    app.get('/files/:filename' , (req , res) => {
    fs.readFile(`./files/${req.params.filename}`,'utf-8',(err , data) => {
            if (err) return res.status(404).send("❌ File not found");

             res.render('file' , {title:req.params.filename , filedata:data})
    })      


       })
   
       app.get('/delete/:filename' , (req , res) => {
    fs.unlink(`./files/${req.params.filename}`,(err)=>{
        if (err) {
            console.log("error ");
            
            
        }
        else{
            console.log("done successfully");
            res.redirect('/');
            
        }

    })   
    })



    app.post('/create' , (req,res) => {
        const details = req.body.details;
        const title = req.body.title;
        fs.writeFile(`./files/${title.split(' ').join('')}.txt`,details,(err) => {
            if(err) return res.status(500).send("❌ Unable to write the file");

         

            res.redirect('/');
        })
    })
    
  app.post('/edit', (req, res) => {
    const previous = req.body.previous.trim();
    let current = req.body.new.trim();

    // Sanitize and ensure .txt
    if (!current.endsWith('.txt')) {
        current = current.split(' ').join('') + '.txt';
    }

    fs.rename(`./files/${previous}`, `./files/${current}`, (err) => {
        if (err) return res.status(500).send("❌ Unable to rename file");

        res.redirect('/edit/' + current); 
    });
});



    app.post('/edit' , (req,res) => {
        const previous = req.body.previous;
        const current = req.body.new;
        fs.rename(`./files/${previous}` , `./files/${current}`,(err) => {
             if (err) {return res.status(500).send("❌ Unable to rename file")};
             res.redirect(`/edit/${current}`);
        })
    })

    app.listen(port , () => {
        console.log(`Server is running at http://localhost:${port}`);
    });