Good Afternoon 
@Aaron Adetunmbi
 and Team, we need clarification on the following as it relates to settlement: Will Interswitch be willing to settle customer in Naira using parallel market rate?
If they are unwilling to settle using black market rate, what are other possible options available to us? Will Interswitch be willing to remit payment to our customer’s suppliers offshore in foreign currency (this is being suggested as a possible way out).


Aaron Adetunmbi
  2 months ago
Good afternoon, please contact sales at ask@interswitchgroup.com to discuss any custom plans for exchange rate and settlements that you have in mind.





####Split payments
the amount input value you’re collecting should be equal to the entire amount in the split_accounts property. and use VNA for merchant_code and 103 for pay_item_id.

the charges will be taken from the amount going to the account marked as isPrimary





PRODUCTION/TEST
please can you confirm if these endpoing are for production environment
INTERSWITCH_AUTH_ENDPOINT='https://apps.qa.interswitchng.com/passport/oauth/token' INTERSWITCH_CARD_PAYMENT_ENDPOINT='https://qa.interswitchng.com/api/v3/purchases' INTERSWITCH_AUTHENTICATE_OTP_ENDPOINT='https://qa.interswitchng.com/api/v3/purchases/otps/auths' INTERSWITCH_RESEND_OTP_ENDPOINT='https://qa.interswitchng.com/api/v3/purchases/otps/resend' INTERSWITCH_TRANSACTION_STATUS_ENDPOINT='https://qa.interswitchng.com/collections/api/v1/gettransaction




Hello 
@Toluwase Collins
 , good morning
here are the endpoints on prod. The initial baseUrl I shared which was - https://api.interswitch.com was a mistake, I realized it and edited the message, I guess that's why you got it wrong, my apologies. kindly use the ones shared bellow as they are with the correct baseUrl - https://api.interswitchng.com
Payments: https://api.interswitchng.com/api/v3/purchases
OTP  https://api.interswitchng.com/api/v3/purchases/otps/auths
Resend:  https://api.interswitchng.com/api/v3/purchases/otps/resend
Thank you and let me know if you encounter any issues