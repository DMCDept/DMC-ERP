using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Drawing;
using DMC_System.iServices.Core.Pos;
using System.Net;
using System.Reflection.Emit;
using System.Runtime.InteropServices.ComTypes;
using DMC_System.iServices.Core.Gld;

namespace DMC_System.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for Customers
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Customers : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Customers()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
       
            #region Paramater
            System.Guid? iQID = null;
            if(Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? StoreQID = null;
            if (Data[1].Length != 0)
                StoreQID = new Guid(Data[1]);


            System.Guid? PriceTierQID = null;
            if (Data[2].Length != 0)
                PriceTierQID = new Guid(Data[2]);


            System.Guid? TaxQID = null;
            if (Data[3].Length != 0)
                TaxQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[4].Length != 0)
                CurrencyQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            if (Data[5].Length != 0)
                iAccountQID = new Guid(Data[5]);
            
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Customers Customers = new iCore.Pos.POS_Customers(Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Customers.GetOrigin(
                    iQID,
                    StoreQID,
                    PriceTierQID,
                    TaxQID,
                    CurrencyQID, 
                    iAccountQID);
                    iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? StoreQID = null;
            if (Data[1].Length != 0)
                StoreQID = new Guid(Data[1]);


            System.Guid? PriceTierQID = null;
            if (Data[2].Length != 0)
                PriceTierQID = new Guid(Data[2]);


            System.Guid? TaxQID = null;
            if (Data[3].Length != 0)
                TaxQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[4].Length != 0)
                CurrencyQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            if (Data[5].Length != 0)
                iAccountQID = new Guid(Data[5]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Customers Customers = new iCore.Pos.POS_Customers(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Customers.GetView(
                    iQID,
                    StoreQID,
                    PriceTierQID,
                    TaxQID,
                    CurrencyQID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Customers_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? StoreQID = null;
            if (Data[1].Length != 0)
                StoreQID = new Guid(Data[1]);

            System.Guid? PriceTierQID = null;
            if (Data[2].Length != 0)
                PriceTierQID = new Guid(Data[2]);

            System.Guid? TaxQID = null;
            if (Data[3].Length != 0)
                TaxQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[4].Length != 0)
                CurrencyQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[5].Length != 0)
                Top = Data[5];

            System.String Where = null;
            if (Data[6].Length != 0)
                Where = Data[6];


            System.String Keyword = null;
            if (Data[7].Length != 0)
                Keyword = Data[7];


            System.String Order = null;
            if (Data[8].Length != 0)
                Order = Data[8];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Pos.POS_Customers Customers = new iCore.Pos.POS_Customers(Hallmark);


            #region Customers
            try
            {
                #region POS_Customers_Sp_Qry  
                Customers.POS_Customers_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    StoreQID,
                                                    PriceTierQID,
                                                    TaxQID,
                                                    CurrencyQID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Customers.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Customers.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = Customers.POS_Customers_Fn_Count(null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            Customers.POS_Customers_Sp_Qry_Count
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            iQID,
            StoreQID,
            PriceTierQID,
            TaxQID,
            CurrencyQID,
            
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Where,
            Keyword,
            ref ResultOfRecords);
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

       
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Customers_Sp_Ins(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.String Title = null;
            if (Data[2].Length != 0)
                Title = Data[2];

            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Data[3];

            System.String Nickname = null;
            if (Data[4].Length != 0)
                Nickname = Data[4];

            System.Boolean? IsPerson = null;
            if (Data[5].Length != 0)
                IsPerson = Convert.ToBoolean(Data[5]);


            System.DateTime? Birthdate = null;
            if (Data[6] != null && Data[6].Length != 0)
                Birthdate = Convert.ToDateTime(Data[6]);

            System.Guid? StoreQID = null;
            if (Data[7].Length != 0)
                StoreQID = new Guid(Data[7]);

            System.String Address = null;
            if (Data[8].Length != 0)
                Address = Data[8];

            System.String ZipCode = null;
            if (Data[9].Length != 0)
                ZipCode = Data[9];

            System.String Area = null;
            if (Data[10].Length != 0)
                Area = Data[10];

            System.String City = null;
            if (Data[11].Length != 0)
                City = Data[11];

            System.String Country = null;
            if (Data[12].Length != 0)
                Country = Data[12];

            System.String Mob1 = null;
            if (Data[13].Length != 0)
                Mob1 = Data[13];

            System.String Mob2 = null;
            if (Data[14].Length != 0)
                Mob2 = Data[14];

            System.String Tel1 = null;
            if (Data[15].Length != 0)
                Tel1 = Data[15];

            System.String Tel2 = null;
            if (Data[16].Length != 0)
                Tel2 = Data[16];

            System.String Fax1 = null;
            if (Data[17].Length != 0)
                Fax1 = Data[17];

            System.String Fax2 = null;
            if (Data[18].Length != 0)
                Fax2 = Data[18];

            System.String EMail = null;
            if (Data[19].Length != 0)
                EMail = Data[19];

            System.Boolean? IsBlackList = null;
            if (Data[20].Length != 0)
                IsBlackList = Convert.ToBoolean(Data[20]);

            System.DateTime? StartDate = null;
            if (Data[21] != null && Data[21].Length != 0)
                StartDate = Convert.ToDateTime(Data[21]);


            System.Decimal? CreditSaleLimit = null;
            if (Data[22].Length != 0)
                CreditSaleLimit = Convert.ToDecimal(Data[22]);

            System.Boolean? AllowReturn = null;
            if (Data[23].Length != 0)
                AllowReturn = Convert.ToBoolean(Data[23]);


            System.Boolean? AllowCreditCard = null;
            if (Data[24].Length != 0)
                AllowCreditCard = Convert.ToBoolean(Data[24]);


            System.Boolean? AllowCheck = null;
            if (Data[25].Length != 0)
                AllowCheck = Convert.ToBoolean(Data[25]);


            System.Guid? PriceTierQID = null;
            if (Data[26].Length != 0)
                PriceTierQID = new Guid(Data[26]);

            System.Boolean? IsTaxFree = null;
            if (Data[27].Length != 0)
                IsTaxFree = Convert.ToBoolean(Data[27]);

            System.Guid? TaxQID = null;
            if (Data[28].Length != 0)
                TaxQID = new Guid(Data[28]);

            System.String Username = null;
            if (Data[29].Length != 0)
                Username = Data[29];


            System.Decimal? DiscountPercent = null;
            if (Data[30].Length != 0)
                DiscountPercent = Convert.ToDecimal(Data[30]);

            System.Byte? PaymentMethod = null;
            if (Data[31].Length != 0)
                PaymentMethod = Convert.ToByte(Data[31]);

            System.String Notes = null;
            if (Data[32].Length != 0)
                Notes = Data[32];

            System.String TaxRegistration = null;
            if (Data[33].Length != 0)
                TaxRegistration = Data[33];

            System.String CommercialRegistration = null;
            if (Data[34].Length != 0)
                CommercialRegistration = Data[34];


            System.Guid? CurrencyQID = null;
            if (Data[35] != null && Data[35].Length != 0)
                CurrencyQID = new Guid(Data[35]);


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Customers Customers = new iCore.Pos.POS_Customers(Hallmark);

           try
            {
                #region POS_Customers_Sp_Ins  
                Customers.POS_Customers_Sp_Ins(
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ref iQID,
                                                    iUID,
                                                    Title,
                                                    Name,
                                                    Nickname,
                                                    IsPerson,
                                                    Birthdate,
                                                    StoreQID,
                                                    Address,
                                                    ZipCode,
                                                    Area,
                                                    City,
                                                    Country,
                                                    Mob1,
                                                    Mob2,
                                                    Tel1,
                                                    Tel2,
                                                    Fax1,
                                                    Fax2,
                                                    EMail,
                                                    IsBlackList,
                                                    StartDate,
                                                    CreditSaleLimit,
                                                    AllowReturn,
                                                    AllowCreditCard,
                                                    AllowCheck,
                                                    PriceTierQID,
                                                    IsTaxFree,
                                                    TaxQID,
                                                    UserName,
                                                    DiscountPercent,
                                                    PaymentMethod,
                                                    Notes,
                                                    TaxRegistration,
                                                    CommercialRegistration,
                                                    CurrencyQID,
                                                    iAccountQID,
                                                    iEntry,
                                                    iEntryTime,
                                                    iEntrySystem,
                                                    iEntryDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_POS_Att_Customers_Qry(iQID,StoreQID,PriceTierQID,TaxQID,CurrencyQID);
            result += "\n}";
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Customers_Sp_Upd(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.String Title = null;
            if (Data[2].Length != 0)
                Title = Data[2];

            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Data[3];

            System.String Nickname = null;
            if (Data[4].Length != 0)
                Nickname = Data[4];

            System.Boolean? IsPerson = null;
            if (Data[5].Length != 0)
                IsPerson = Convert.ToBoolean(Data[5]);


            System.DateTime? Birthdate = null;
            if (Data[6] != null && Data[6].Length != 0)
                Birthdate = Convert.ToDateTime(Data[6]);

            System.Guid? StoreQID = null;
            if (Data[7].Length != 0)
                StoreQID = new Guid(Data[7]);

            System.String Address = null;
            if (Data[8].Length != 0)
                Address = Data[8];

            System.String ZipCode = null;
            if (Data[9].Length != 0)
                ZipCode = Data[9];

            System.String Area = null;
            if (Data[10].Length != 0)
                Area = Data[10];

            System.String City = null;
            if (Data[11].Length != 0)
                City = Data[11];

            System.String Country = null;
            if (Data[12].Length != 0)
                Country = Data[12];

            System.String Mob1 = null;
            if (Data[13].Length != 0)
                Mob1 = Data[13];

            System.String Mob2 = null;
            if (Data[14].Length != 0)
                Mob2 = Data[14];

            System.String Tel1 = null;
            if (Data[15].Length != 0)
                Tel1 = Data[15];

            System.String Tel2 = null;
            if (Data[16].Length != 0)
                Tel2 = Data[16];

            System.String Fax1 = null;
            if (Data[17].Length != 0)
                Fax1 = Data[17];

            System.String Fax2 = null;
            if (Data[18].Length != 0)
                Fax2 = Data[18];

            System.String EMail = null;
            if (Data[19].Length != 0)
                EMail = Data[19];

            System.Boolean? IsBlackList = null;
            if (Data[20].Length != 0)
                IsBlackList = Convert.ToBoolean(Data[20]);

            System.DateTime? StartDate = null;
            if (Data[21] != null && Data[21].Length != 0)
                StartDate = Convert.ToDateTime(Data[21]);


            System.Decimal? CreditSaleLimit = null;
            if (Data[22].Length != 0)
                CreditSaleLimit = Convert.ToDecimal(Data[22]);

            System.Boolean? AllowReturn = null;
            if (Data[23].Length != 0)
                AllowReturn = Convert.ToBoolean(Data[23]);


            System.Boolean? AllowCreditCard = null;
            if (Data[24].Length != 0)
                AllowCreditCard = Convert.ToBoolean(Data[24]);


            System.Boolean? AllowCheck = null;
            if (Data[25].Length != 0)
                AllowCheck = Convert.ToBoolean(Data[25]);


            System.Guid? PriceTierQID = null;
            if (Data[26].Length != 0)
                PriceTierQID = new Guid(Data[26]);

            System.Boolean? IsTaxFree = null;
            if (Data[27].Length != 0)
                IsTaxFree = Convert.ToBoolean(Data[27]);

            System.Guid? TaxQID = null;
            if (Data[28].Length != 0)
                TaxQID = new Guid(Data[28]);

            System.String Username = null;
            if (Data[29].Length != 0)
                Username = Data[29];


            System.Decimal? DiscountPercent = null;
            if (Data[30].Length != 0)
                DiscountPercent = Convert.ToDecimal(Data[30]);

            System.Byte? PaymentMethod = null;
            if (Data[31].Length != 0)
                PaymentMethod = Convert.ToByte(Data[31]);

            System.String Notes = null;
            if (Data[32].Length != 0)
                Notes = Data[32];

            System.String TaxRegistration = null;
            if (Data[33].Length != 0)
                TaxRegistration = Data[33];

            System.String CommercialRegistration = null;
            if (Data[34].Length != 0)
                CommercialRegistration = Data[34];


            System.Guid? CurrencyQID = null;
            if (Data[35] != null && Data[35].Length != 0)
                CurrencyQID = new Guid(Data[35]);



            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Customers Customers = new iCore.Pos.POS_Customers(Hallmark);

            try
            {
                #region POS_Customers_Sp_Upd  
                Customers.POS_Customers_Sp_Upd(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iQID,
                                                    iUID,
                                                    Title,
                                                    Name,
                                                    Nickname,
                                                    IsPerson,
                                                    Birthdate,
                                                    StoreQID,
                                                    Address,
                                                    ZipCode,
                                                    Area,
                                                    City,
                                                    Country,
                                                    Mob1,
                                                    Mob2,
                                                    Tel1,
                                                    Tel2,
                                                    Fax1,
                                                    Fax2,
                                                    EMail,
                                                    IsBlackList,
                                                    StartDate,
                                                    CreditSaleLimit,
                                                    AllowReturn,
                                                    AllowCreditCard,
                                                    AllowCheck,
                                                    PriceTierQID,
                                                    IsTaxFree,
                                                    TaxQID,
                                                    UserName,
                                                    DiscountPercent,
                                                    PaymentMethod,
                                                    Notes,
                                                    TaxRegistration,
                                                    CommercialRegistration,
                                                    CurrencyQID,                                                
                                                    iAccountQID,
                                                    iEntry,
                                                    iEntryTime,
                                                    iEntrySystem,
                                                    iEntryDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";
            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Customers_Sp_Del(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iAccountQID = null;


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;
            System.Int32? iReference = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            #endregion
            iAccountQID = (Guid)iAcc["iQID"];

            iCore.Pos.POS_Customers Customers = new iCore.Pos.POS_Customers(Hallmark);

            try
            {
                #region POS_Customers_Sp_Del  
                Customers.POS_Customers_Sp_Del(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    iDeleteRelatedData,
                                                    iReference);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";
            return result;
        }


        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Title": result = true; break;
                case "Name": result = true; break;
                case "Nickname": result = true; break;
                case "IsPerson": result = true; break;
                case "Birthdate": result = true; break;
                case "StoreQID": result = true; break;
                case "Address": result = true; break;
                case "ZipCode": result = true; break;
                case "Area": result = true; break;
                case "City": result = true; break;
                case "Mob1": result = true; break;
                case "Mob2": result = true; break;
                case "Tel1": result = true; break;
                case "Tel2": result = true; break;
                case "Fax1": result = true; break;
                case "Fax2": result = true; break;
                case "EMail": result = true; break;
                case "IsBlackList": result = true; break;
                case "StartDate": result = true; break;
                case "CreditSaleLimit": result = true; break;
                case "AllowReturn": result = true; break;
                case "AllowCreditCard": result = true; break;
                case "AllowCheck": result = true; break;
                case "PriceTierQID": result = true; break;
                case "IsTaxFree": result = true; break;
                case "TaxQID": result = true; break;
                case "Username": result = true; break;
                case "DiscountPercent": result = true; break;
                case "PaymentMethod": result = true; break;
                case "Notes": result = true; break;
                case "TaxRegistration": result = true; break;
                case "CommercialRegistration": result = true; break;
                case "CurrencyQID": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "AccountantQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        string Get_POS_Att_Customers_Qry(System.Guid? iQID, System.Guid? StoreQID, System.Guid? PriceTierQID, System.Guid? TaxQID, System.Guid? CurrencyQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Customers Customers = new iCore.Pos.POS_Customers(Hallmark);


            try
            {
                Customers.POS_Customers_Sp_Qry(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                    iQID,
                                    StoreQID,
                                    PriceTierQID,
                                    TaxQID,
                                    CurrencyQID,
                                    iAccountQID,
                                    iUser,
                                    ref iMessage,
                                    ref iMessageText,
                                    Top,
                                    Where,
                                    Keyword,
                                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Customers.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Customers.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }
    }
}
