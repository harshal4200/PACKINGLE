# Google Sheet connect karna (ek baar)
1. connect.packingle@gmail.com se sheets.google.com par nayi sheet banao: "PACKINGLE Enquiries".
2. Sheet mein Extensions > Apps Script kholo. Purana code hatao, google-sheet-script.gs ka poora code paste karke Save karo.
3. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Deploy karo aur permission allow karo.
4. Web app URL (jo /exec par khatam hota hai) copy karo.
5. app.js ki pehli line mein SHEET_URL='' ke quotes ke beech URL paste karo.
6. Website dobara upload karo aur ek test enquiry bharo. Sheet mein row aani chahiye.

Script badalne par: Deploy > Manage deployments > Edit > New version.
Sheet ko public share mat karo, usmein customers ke phone number honge.
