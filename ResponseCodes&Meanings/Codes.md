Response Code List
Search:




Codes:                          Details/Meaning
00                          Approved by Financial Institution

01                          Refer to Financial Institution

02                         Refer to Financial Institution, Special Condition
 Response Code List
Search:
00Approved by Financial Institution01





Refer to Financial Institution





02





Refer to Financial Institution, Special Condition





03





Invalid Merchant





04





Pick-up card





05





Do Not Honor





06





Error





07





Pick-Up Card, Special Condition





08





Honor with Identification





09





Request in Progress





10





Approved by Financial Institution





11





Approved by Financial Institution





12





Invalid Transaction





13





Invalid Amount





14





Invalid Card Number





15





No Such Financial Institution





16





Approved by Financial Institution, Update Track 3





17





Customer Cancellation





18





Customer Dispute





19





Re-enter Transaction





20





Invalid Response from Financial Institution





21





No Action Taken by Financial Institution





22





Suspected Malfunction





23





Unacceptable Transaction Fee





24





File Update not Supported





25





Unable to Locate Record





26





Duplicate Record





27





File Update Field Edit Error





28





File Update File Locked





29





File Update Failed





30





Format Error





31





Bank Not Supported





32





Completed Partially by Financial Institution





33





Expired Card, Pick-Up





34





Suspected Fraud, Pick-Up





35





Contact Acquirer, Pick-Up





36





Restricted Card, Pick-Up





37





Call Acquirer Security, Pick-Up





38





PIN Tries Exceeded, Pick-Up





39





No Credit Account





40





Function not Supported





41





Lost Card, Pick-Up





42





No Universal Account





43





Stolen Card, Pick-Up, Stolen Card, Pick-Up





44





No Investment Account





Z1(46)





Wrong login details on payment page attempting to login to QT





51





Insufficient Funds





52





No Check Account





53





No Savings Account





54





Expired Card





55





Incorrect PIN





56





No Card Record





57





Transaction not Permitted to Cardholder





58





Transaction not Permitted on Terminal





59





Suspected Fraud





60





Contact Acquirer





61





Exceeds Withdrawal Limit





62





Restricted Card





63





Security Violation





64





Original Amount Incorrect





65





Exceeds withdrawal frequency





66





Call Acquirer Security





67





Hard Capture





68





Response Received Too Late





75





PIN tries exceeded





76





Reserved for Future Postilion Use





77





Intervene, Bank Approval Required





78





Intervene, Bank Approval Required for Partial Amount





90





Cut-off in Progress





91





Issuer or Switch Inoperative





Z1(92)





Routing Error.





93





Violation of law





94





Duplicate Transaction





95





Reconcile Error





96





System Malfunction





98





Exceeds Cash Limit





Z0





Transaction Not Completed





Z4





Integration Error





Z1





Transaction Error





Z1(46)





Wrong login details on payment page attempting to login to QT





Z1 (XM1)





Suspected Fraudulent Transaction





Z5





Duplicate Transaction Reference





Z6





Customer Cancellation





Z25





Transaction not Found. Transaction you are querying does not exist on WebPAY





Z30





Cannot retrieve risk profile





Z61





Payment Requires Token.  
OTP Cancellation





Z62





Request to Generate Token is Successful





Z63





Token Not Generated. Customer Not Registered on Token Platform





Z64





Error Occurred. Could Not Generate Token





Z65





Payment Requires Token Authorization





Z66





Token Authorization Successful





Z67





Token Authorization Not Successful. Incorrect Token Supplied





Z68





Error Occurred. Could Not Authenticate Token





Z69





Customer Cancellation Secure3D





Z70





Cardinal Authentication Required





Z71





Cardinal Lookup Successful





Z72





Cardinal Lookup Failed / means the card didnt not exist on cardinal





Z73





Cardinal Authenticate Successful





Z74





Cardinal Authenticate Failed





Z8





Invalid Card Details





Z81





Bin has not been configured





Z82





Merchant not configured for bin





Z9





Cannot Connect to Passport Service





Z15





Cannot Connect to Payphone Service





Z16





Cannot Connect to Loyalty Service





A3





Database Error





A9





Incorrect Phone Number





X04





Minimum Amount for Payment Item Not Met





X03





Exceeds Maximum Amount Allowed





Z1 (X10)





3d Secure Authenticate failed





T0





Token Request Successful





T1





Token Request Failed





T2





Token Authentication Pending





S0





TimeOut calling postilion service





S1





Invalid response from Postilion Service





XG0





Cannot Retrieve Collections Account





XG1





Successfully Retrieved Collections Account





XG2





Could not retrieve collections account from key store





PC1





Could not retrieve prepaid card number from key store





XS1





Exceeded time period to completed transaction





XNA





No acquirer found for mutli acquired payable





AE1





Auto enrollment balance enquiry failed





AE2





Auto enrollment account number and phone number validation failed





AE3





Auto enrollment cannot add card to Safe token





AE4





Auto enrollment error occurred





E10





Missing service identifier: You have not specify a service provider for this request, please specify a valid service identifier.





E11





Missing transaction type: You have not specify a transaction type for this request, please specify a valid transaction type





E12





Missing authentication credentials. Security token header might be missing.





E18





The service provider is unreachable at the moment





E19





An invalid response was received from remote host, please contact system administrator.





E20





Request as timed out





E21





An unknown error has occurred, please contact system administrator.





E34





System busy





E42





invalid auth data error. Pan or expiry date is empty.





E43





"PIN cannot be empty"





E48





Invalid OTP identifier code





E49





Invalid AuthDataVersion code





E54





Could not get response from HSM





E56





The PAN contains an invalid character





E57





The PIN contains an invalid character





E60





Invalid merchant code





E61





Invalid payable code





20021





No hash at all/no hash in requery





20031





Invalid value for ProductId (in request or REQUERY) / amount miust be supplied





20050





Hash computation wrong/no hash in payment request






Response codes
Suggest Edits
Transactions are valid for 30mins. Any response you get after 30 mins should be considered the final response.
However, customers can retry the same transaction till it expires, so response codes can change till the transaction is successful, fails, or it expires.
For webhook responses, the event type TRANSACTION.COMPLETED is used to indicate a final webhook event where no further updates would be sent for a particular transaction.
Response DescriptionResponse CodeStatusFinal Response Codes(customer cannot retry)








































Approved by Financial Institution, Partial





10





Successful





Approved by Financial Institution, VIP





11





Successful





Approved by Financial Institution





00





Successful





Transaction In Progress





09





Pending





Other Responses








































Account error, please contact your bank





X00












The amount requested is above the limit permitted by your bank, please contact your bank





X03












The amount requested is too low





X04












The amount requested is above the limit permitted by your bank, please contact your bank





X05












The card number inputted is invalid, please re-try with a valid card number





14












Incorrect Security details provided. Pin tries exceeded.





38












Incorrect Security details provided





55












Incorrect card details, please verify that the expiry date inputted is correct.





56












Your bank has prevented your card from carrying out this transaction, please contact your bank





57












Your bank has prevented your card from carrying out this transaction, please contact your bank





61












Incorrect security details provided. Pin tries exceeded.





75












Refer to Financial Institution.





01












Refer to Financial Institution, Special Condition





02












Invalid Merchant





03












Pick-up Card





04












Do not honor





05












Error





06












Pick-up Card, Special Condition





07












Honor with identification





08












Request in Progress





09












Invalid Transaction





12












Invalid Amount





13












No Such Financial Institution





15












Approved by Financial Institution, Update Track 3





16












Customer Cancellation





17












Customer Dispute





18












Re-enter Transaction





19












Invalid Response from Financial Institution





20












No Action Taken by Financial Institution





21












Suspected Malfunction





22












Unacceptable Transaction Fee





23












File Update not Supported





24












Duplicate Record





26












File Update File Edit Error





27












File Update File Locked





28












File Update Failed





29












Format Error





30












Bank Not Supported





31












Completed Partially by Financial





32












Institution Expired Card, Pick-Up





33












Suspected Fraud, Pick-Up





34












Contact Acquirer, Pick-Up





35












Restricted Card, Pick-Up





36












Call Acquirer Security, Pick-Up





37












PIN Tries Exceeded, Pick-Up





38












No Credit Account





39












Function not supported





40












Lost Card, Pick-Up





41












No Universal Account





42












No Investment Account





44












Insufficient Funds





51












No Check Account





52












No Savings Account





53












Expired Card





54












Incorrect PIN





55












No Card Record





56












Suspected Fraud





59












Contact Acquirer





60












Restricted Card





62












Security Violation





63












Original Amount Incorrect





64












Exceeds withdrawal frequency





65












Call Acquirer Security





66












Hard Capture





67












Response Received Too Late





68












PIN tries exceeded





75












Intervene, Bank Approval Required





77












Intervene, Bank Approval Required for Partial Amount





78












Cut-off in Progress





90












Issuer or Switch Inoperative





91












Routing Error





92












Violation of law





93












Duplicate Transaction





94












Reconcile Error





95












System Malfunction





96












Exceeds Cash Limit





98












Unexpected error





A0












Transaction not permitted to card holder, via channels





A4












Transaction Error





Z1












Bank account error





Z2












Bank collections account error





Z3












Interface Integration Error





Z4












Duplicate Reference Error





Z5












Incomplete Transaction





Z6












Transaction Split Pre-processing Error





Z7












Invalid Card Number, via channels





Z8












Transaction not permitted to card holder, via channels





Z9












Transaction not found





Z25












Payment Requires Token





Z61












Request to Generate Token is Successful





Z62












Token Not Generated. Customer Not Registered on Token Platform





Z63












Error Occurred. Could Not Generate Token





Z64












Payment Requires Token Authorization





Z65












Token Authorization Successful





Z66












Token Authorization Not Successful. Incorrect Token Supplied





Z67












Error Occurred. Could Not Authenticate Token





Z68












Customer Cancellation Secure3D





Z69












Cardinal Authentication Required





Z70












Cardinal Lookup Successful





Z71












Cardinal Lookup Failed





Z72












Cardinal Authenticate Successful





Z73












Cardinal Authenticate Failed





Z74












Error calling Cybersource Service





Z80












Bin has not been configured





Z81












Merchant not configured for bin





Z82












Pending



















Transaction Status Unconfrimed





Z0





Pending






Refund API Response Codes
Please refer to the standard HTTP response codes. Where anything starting with 2XX signifies approved, 4XX means client error and 5XX indicates server error. When the response codes start with 4XX or 5XX, an error object will be returned to explain further the reason for this failure. Find common response codes and their descriptions below:
CodeDescription60002





Refund amount greater than transaction amount





10400





Error creating refund: This refund reference has already been used.





10500





Server Error/ Error processing request, please try again.





404





Transaction not found for merchant





400





Error creating refund: refund amount greater than transaction amount





500





Could not validate refund.






API & HTTP Response Codes
Payment API – Response Codes
HTTP Response Codes
| Response
Code | Response Description |
| 200 | Approved |
| 202 | Transaction Accepted, further action is required form client. An applcation response will be returned to furhter described the type of authentication required. |
| 400 | The request is badly formatted by client |
| 401 | Not authorized to Client. |
| 403 | Transaction not completed because of user | did he or she complete the transaction
| 404 | Transaction/Payment/Customer/Payment Method (Resource) not found |
| 500 | Internal applcaition error. Please contact Interswitch |
Further action required from Client, An HTTP response code 202 is returned.
| Response Code | Response Description |
| T0 | An OTP is required before transaction is approved |
| S0 | A Visa 3DSecure is required before transaction is approved |
Bad Request: The request was invalid because of something you are doing wrong. An HTTP 400 will be returned.
| Response Code | Response Description |
| E32 | JSON is badly formatted or it contains invalid character. |
| E37 | Invalid consumer request |
| E39 | transactionRef field cannot be null/empty |
| E42 | Auth data error did you pass auth data in the request
PAN cannot be empty
Expiry Date cannot be empty
PIN cannot be empty |
| E43 | PAN cannot be null or empty |
| E44 | transactionRef must be between 6 and 50 characters |
| E40 | currency field cannot be null/empty |
| E41 | Currency not yet supported |
| E45 | customerId field connot be null/empty |
| E47 | Otp field cannot be null or empty |
| E48 | otpIdentifier field cannot be null or empty |
| E49 | authData version not supported |
| E50 | no valid paymentCode found, please contact system administrator |
| E51 | amount field cannot be null/empty |
| E56 | The PAN contains an invalid character |
| E57 | The PIN contains an invalid character |
| E58 | The Expiry Date contains an invalid character |
| E59 | The Cvv2 contains an invalid character |
| Response Code | Response Description |
| A8 | Insufficient Funds |
| Z25 | Transaction does not exist |
Unauthorized/Forbidden: Authentication credentials missing or incorrect; once you change credential info, you’ll be fine
| Response Code | Response Description |
| E12 | Missing authentication credentials: Security token header might be missing. |
| E14 | Missing content type: No content type specified for request. Please see API documentation for allowed content type. |
| E22 | Invalid authentication credentials: Missing access key Id. |
| E23 | Invalid authentication credentials: Missing nonce data. |
| E24 | Invalid authentication credentials: Timestamp out of window. |
| E25 | Invalid authentication credentials: Nonce already used. |
| E26 | Invalid authentication credentials: Signature cannot be authenticated. |
| E27 | An unknown error has occurred during authentication. |
| E28 | You do not have sufficient right to access this service. |
| E29 | Invalid authentication credentials: Missing timestamp |
| E30 | Invalid authentication credentials: Invalid Token |
Internal Application Error – Something is broken. Please contact Interswitch (covers application/server/service outages)
| Response Code | Response Description |
| E16 | This service has not been enabled on this platform, please contact the system administrator. |
| E18 | The service provider is unreachable at the moment, please try again later. |
| E38 | Invalid provider response |
| E53 | Bad Network Connection Error Code |
| Z1 | Internal error |
Application responses:
| 30020 | Duplicate TransferCode/Request reference |
| 70013 | Unrecognized customer |
| X03 | Exceeds Maximum Amount |
| X04 | Does Not Meet Minimum Transaction Amount |
| Z8 | Error with Card details (e.g Expiry date) |
| X10 | Secure 3D Authentication Failure |
| T2 | Otp required – Card not enrolled/enabled |
| 80001 | Invalid Token Supplied |
| 81001 | Token has been blocked |
| 81002 | Token has not been activated |
| 70003 | Card has not been registered for OTP or Unknown Card |
| 70004 | Card has not been approved for OTP |
| 70005 | Card has not been disabled |
Transaction processing responses
| Response Code | Response Description |
| 14 | Invalid card number |
| 51 | Insufficient Funds |
| 55 | Incorrect PIN |
| 56 | No card record |
| 57 | Transaction not permitted to a cardholder |
| 61 | Exceeds Withdrawal Limit |
| 62 | Restricted card |
| 63 | Security violation |
| 65 | | Exceeds withdrawal frequency | |
| 75 | PIN tries exceeded |
| 91 | Issuer or switch inoperative |
| 94 | Duplicate transaction |
| 96 | System Malfunction |
| 98 | Exceeds Cash Limit |


