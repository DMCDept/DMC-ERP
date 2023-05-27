using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.Gld.LG
{
    /// <summary>
    /// Summary description for Letters_Of_Guarantee
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Letters_Of_Guarantee : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Letters_Of_Guarantee()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "LetterNo": result = true; break;
                case "AccountantQID": result = true; break;
                case "BankQID": result = true; break;
                case "GranteeQID": result = true; break;
                case "BankQID_Name": result = true; break;
                case "GranteeName": result = true; break;
                case "ContactQID": result = true; break;
                case "Reasons": result = true; break;
                case "ReferenceQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Exchange": result = true; break;
                case "ExchangeValue": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "ValueText": result = true; break;
                case "LocalValueText": result = true; break;
                case "RequestDate": result = true; break;
                case "Date": result = true; break;
                case "EndDate": result = true; break;
                case "CycleQID": result = true; break;
                case "StatusID": result = true; break;
                case "Notes": result = true; break;
                case "ImageURL": result = true; break;
                case "Impact": result = true; break;
                case "IsFinished": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "ContactQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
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
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? AccountantQID = null;
            if (Data[1].Length != 0)
                AccountantQID = new Guid(Data[1]);

            System.Guid? BankQID = null;
            if (Data[2].Length != 0)
                BankQID = new Guid(Data[2]);

            System.Guid? GranteeQID = null;
            if (Data[3].Length != 0)
                GranteeQID = new Guid(Data[3]);

            System.Guid? ContactQID = null;
            if (Data[4].Length != 0)
                ContactQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);


            System.Guid? iAccountQID = null;
            if (Data[6].Length != 0)
                iAccountQID = new Guid(Data[6]);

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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee LG = new iCore.Gld.LG.iGld_Letters_Of_Guarantee(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = LG.GetOrigin(iQID,
                    AccountantQID,
                    BankQID,
                    GranteeQID,
                    ContactQID,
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

            System.Guid? AccountantQID = null;
            if (Data[1].Length != 0)
                AccountantQID = new Guid(Data[1]);

            System.Guid? BankQID = null;
            if (Data[2].Length != 0)
                BankQID = new Guid(Data[2]);

            System.Guid? GranteeQID = null;
            if (Data[3].Length != 0)
                GranteeQID = new Guid(Data[3]);

            System.Guid? ContactQID = null;
            if (Data[4].Length != 0)
                ContactQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);


            System.Guid? iAccountQID = null;
            if (Data[6].Length != 0)
                iAccountQID = new Guid(Data[6]);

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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee LG = new iCore.Gld.LG.iGld_Letters_Of_Guarantee(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = LG.GetView(iQID,
                    AccountantQID,
                    BankQID,
                    GranteeQID,
                    ContactQID,
                    CurrencyQID,
                    iAccountQID);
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
        public string iGld_Letters_Of_Guarantee_Qry(string[] Credential, string[] Data)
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

            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? AccountantQID = null;
            if (Data[1].Length != 0)
                AccountantQID = new Guid(Data[1]);
            
            System.Guid? BankQID = null;
            if (Data[2].Length != 0)
                BankQID = new Guid(Data[2]);

            System.Guid? GranteeQID = null;
            if (Data[3].Length != 0)
                GranteeQID = new Guid(Data[3]);

            System.Guid? ContactQID = null;
            if (Data[4].Length != 0)
                ContactQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);


            System.Guid? iAccountQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[7].Length != 0)
                Top = Data[7];

            System.String Where = null;
            if (Data[8].Length != 0)
                Where = Data[8];


            System.String Keyword = null;
            if (Data[9].Length != 0)
                Keyword = Data[9];


            System.String Order = null;
            if (Data[10].Length != 0)
                Order = Data[10];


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

            iCore.Gld.iGld_Letters_Of_Guarantee LG = new iCore.Gld.iGld_Letters_Of_Guarantee(Hallmark);
            
            try
            {
                LG.iGld_Letters_Of_Guarantee_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    AccountantQID,
                    BankQID,
                    GranteeQID,
                    ContactQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in LG.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    string fielddata = formatDataType.GetValue(dr[dc.ColumnName]);
                    row.Add(dc.ColumnName, fielddata);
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
        public string iGld_Letters_Of_Guarantee_Ins(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);


            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.String LetterNo = null;
            if (Data[2].Length != 0)
                LetterNo = Data[2];


            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

            System.Guid? BankQID = null;
            if (Data[4].Length != 0)
                BankQID = new Guid(Data[4]);



            System.Guid? GranteeQID = null;
            if (Data[5] == null)
                GranteeQID = new Guid(Data[5]);
            
            System.String GranteeName = null;
            if (Data[6].Length != 0)
                GranteeName = Data[6];

            System.Guid? ContactQID = null;
            if (Data[7].Length != 0)
                ContactQID = new Guid(Data[7]);

            System.String Reasons = null;
            if (Data[8].Length != 0)
                Reasons = Data[8];

            System.Guid? ReferenceQID = null;
            if (Data[9].Length != 0)
                ReferenceQID = new Guid(Data[9]);


            System.Guid? CurrencyQID = null;
            if (Data[10].Length != 0)
                CurrencyQID = new Guid(Data[10]);

            System.Byte? Exchange = null;
            if (Data[11].Length != 0)
                Exchange = Convert.ToByte(Data[11]);

            System.Decimal? ExchangeValue = null;
            if (Data[12].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[12]);

            System.Decimal? Value = null;
            if (Data[13].Length != 0)
                Value = Convert.ToDecimal(Data[13]);

            System.Decimal? LocalValue = null;
            if (Data[14].Length != 0)
                LocalValue = Convert.ToDecimal(Data[14]);

            System.String ValueText = null;
            if (Data[15].Length != 0)
                ValueText = Data[15];

            System.String LocalValueText = null;
            if (Data[16].Length != 0)
                LocalValueText = Data[16];

            System.DateTime? RequestDate = null;
            if (Data[17].Length != 0)
                RequestDate = Convert.ToDateTime(Data[17]);

            System.DateTime? Date = null;
            if (Data[18].Length != 0)
                Date = Convert.ToDateTime(Data[18]);

            System.DateTime? EndDate = null;
            if (Data[19].Length != 0)
                EndDate = Convert.ToDateTime(Data[19]);

            System.Guid? CycleQID = null;
            if (Data[20].Length != 0)
                CycleQID = new Guid(Data[20]);

            System.Int32? StatusID = null;
            if (Data[21].Length != 0)
                StatusID = Convert.ToInt32(Data[21]);

            System.String Notes = null;
            if (Data[22].Length != 0)
                Notes = Data[22];

            System.String ImageURL = null;
            if (Data[23].Length != 0)
                ImageURL = Data[23];

            System.String Impact = null;
            if (Data[24].Length != 0)
                Impact = Data[24];

            System.Boolean? IsFinished = null;
            if (Data[25].Length != 0)
                IsFinished = Convert.ToBoolean(Data[25]);

            System.Guid? iAccountQID = null;
            if (Data[26].Length != 0)
                iAccountQID = new Guid(Data[26]);

            System.String iEntry = null;
            if (Data[27].Length != 0)
                iEntry = Data[27];

            System.DateTime? iEntryTime = null;
            if (Data[28].Length != 0)
                iEntryTime = Convert.ToDateTime(Data[28]);

            System.String iEntrySystem = null;
            if (Data[29].Length != 0)
                iEntrySystem = Data[29];

            System.String iEntryDevice = null;
            if (Data[30].Length != 0)
                iEntryDevice = Data[30];

            System.String iUser = null;
            if (Data[31].Length != 0)
                iUser = Data[31];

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
            iCore.Gld.LG.iGld_Letters_Of_Guarantee LG = new iCore.Gld.LG.iGld_Letters_Of_Guarantee(Hallmark);

            try
            {
                LG.iGld_Letters_Of_Guarantee_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    ref iQID,
                    iUID,
                    LetterNo,
                    AccountantQID,
                    BankQID,
                    GranteeQID,
                    GranteeName,
                    ContactQID,
                    Reasons,
                    ReferenceQID,
                    CurrencyQID,
                    Exchange,
                    ExchangeValue,
                    Value,
                    LocalValue,
                    ValueText,
                    LocalValueText,
                    RequestDate,
                    Date,
                    EndDate,
                    CycleQID,
                    StatusID,
                    Notes,
                    ImageURL,
                    Impact,
                    IsFinished,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);
                iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_LG_Qry(iQID);
            result += "\n}";
            return result;
        }

        string Get_iGld_LG_Qry(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? BankQID = null;
            System.Guid? GranteeQID = null;
            System.Guid? ContactQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? AccountantQID = null;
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
            iCore.Gld.LG.iGld_Letters_Of_Guarantee LG = new iCore.Gld.LG.iGld_Letters_Of_Guarantee(Hallmark);

            try
            {
                LG.iGld_Letters_Of_Guarantee_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    AccountantQID,
                    BankQID,
                    GranteeQID,
                    ContactQID,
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


            foreach (System.Data.DataRow dr in LG.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Letters_Of_Guarantee_Upd(string[] Credential, string[] Data)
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

            System.Guid? iQIDOld = null;
            if (Data[1].Length != 0)
                iQIDOld = new Guid(Data[1]);

            System.String iUID = null;
            if (Data[2].Length != 0)
                iUID = Data[2];

            System.String LetterNo = null;
            if (Data[3].Length != 0)
                LetterNo = Data[3];


            System.Guid? AccountantQID = null;
            if (Data[4].Length != 0)
                AccountantQID = new Guid(Data[4]);

            System.Guid? BankQID = null;
            if (Data[5].Length != 0)
                BankQID = new Guid(Data[5]);



            System.Guid? GranteeQID = null;
            if (Data[6] == null)
                GranteeQID = new Guid(Data[6]);

            System.String GranteeName = null;
            if (Data[7].Length != 0)
                GranteeName = Data[7];

            System.Guid? ContactQID = null;
            if (Data[8].Length != 0)
                ContactQID = new Guid(Data[8]);

            System.String Reasons = null;
            if (Data[9].Length != 0)
                Reasons = Data[9];

            System.Guid? ReferenceQID = null;
            if (Data[10].Length != 0)
                ReferenceQID = new Guid(Data[10]);


            System.Guid? CurrencyQID = null;
            if (Data[11].Length != 0)
                CurrencyQID = new Guid(Data[11]);

            System.Byte? Exchange = null;
            if (Data[12].Length != 0)
                Exchange = Convert.ToByte(Data[12]);

            System.Decimal? ExchangeValue = null;
            if (Data[13].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[13]);

            System.Decimal? Value = null;
            if (Data[14].Length != 0)
                Value = Convert.ToDecimal(Data[14]);

            System.Decimal? LocalValue = null;
            if (Data[15].Length != 0)
                LocalValue = Convert.ToDecimal(Data[15]);

            System.String ValueText = null;
            if (Data[16].Length != 0)
                ValueText = Data[16];

            System.String LocalValueText = null;
            if (Data[17].Length != 0)
                LocalValueText = Data[17];

            System.DateTime? RequestDate = null;
            if (Data[18].Length != 0)
                RequestDate = Convert.ToDateTime(Data[18]);

            System.DateTime? Date = null;
            if (Data[19].Length != 0)
                Date = Convert.ToDateTime(Data[19]);

            System.DateTime? EndDate = null;
            if (Data[20].Length != 0)
                EndDate = Convert.ToDateTime(Data[20]);

            System.Guid? CycleQID = null;
            if (Data[21].Length != 0)
                CycleQID = new Guid(Data[21]);

            System.Int32? StatusID = null;
            if (Data[22].Length != 0)
                StatusID = Convert.ToInt32(Data[22]);

            System.String Notes = null;
            if (Data[23].Length != 0)
                Notes = Data[23];

            System.String ImageURL = null;
            if (Data[24].Length != 0)
                ImageURL = Data[24];

            System.String Impact = null;
            if (Data[25].Length != 0)
                Impact = Data[25];

            System.Boolean? IsFinished = null;
            if (Data[26].Length != 0)
                IsFinished = Convert.ToBoolean(Data[26]);

            System.Guid? iAccountQID = null;
            if (Data[27].Length != 0)
                iAccountQID = new Guid(Data[27]);

            System.String iModify = null;
            if (Data[28].Length != 0)
                iModify = Data[28];

            System.DateTime? iModifyTime = null;
            if (Data[29].Length != 0)
                iModifyTime = Convert.ToDateTime(Data[29]);

            System.String iModifySystem = null;
            if (Data[30].Length != 0)
                iModifySystem = Data[30];

            System.String iModifyDevice = null;
            if (Data[31].Length != 0)
                iModifyDevice = Data[31];

            System.String iUser = null;
            if (Data[32].Length != 0)
                iUser = Data[32];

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
            iCore.Gld.LG.iGld_Letters_Of_Guarantee LG = new iCore.Gld.LG.iGld_Letters_Of_Guarantee(Hallmark);

            try
            {
                LG.iGld_Letters_Of_Guarantee_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    iQIDOld,
                    iUID,
                    LetterNo,
                    AccountantQID,
                    BankQID,
                    GranteeQID,
                    GranteeName,
                    ContactQID,
                    Reasons,
                    ReferenceQID,
                    CurrencyQID,
                    Exchange,
                    ExchangeValue,
                    Value,
                    LocalValue,
                    ValueText,
                    LocalValueText,
                    RequestDate,
                    Date,
                    EndDate,
                    CycleQID,
                    StatusID,
                    Notes,
                    ImageURL,
                    Impact,
                    IsFinished,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + LG.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_LG_Qry(iQID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Letters_Of_Guarantee_Del(string[] Credential, string[] Data)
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

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;

            if (Data[1].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[2].Length != 0)
                iReference = Convert.ToInt32(Data[2]);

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
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.Gld.LG.iGld_Letters_Of_Guarantee LG = new iCore.Gld.LG.iGld_Letters_Of_Guarantee(Hallmark);

            try
            {
                LG.iGld_Letters_Of_Guarantee_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    iDeleteRelatedData,
                    iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in LG.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG.Columns)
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
        public string iGld_Letters_Of_Guarantee_Qry_Count(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? AccountantQID = null;
            if (Data[1].Length != 0)
                AccountantQID = new Guid(Data[1]);

            System.Guid? BankQID = null;
            if (Data[2].Length != 0)
                BankQID = new Guid(Data[2]);

            System.Guid? GranteeQID = null;
            if (Data[3].Length != 0)
                GranteeQID = new Guid(Data[3]);

            System.Guid? ContactQID = null;
            if (Data[4].Length != 0)
                ContactQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[6].Length != 0)
                Where = Data[6];

            System.String Keyword = null;
            if (Data[7].Length != 0)
                Keyword = Data[7];

            System.Int32? NoOfRecords = null;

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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee LG = new iCore.Gld.LG.iGld_Letters_Of_Guarantee(Hallmark);

            try
            {
                LG.iGld_Letters_Of_Guarantee_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    AccountantQID,
                    BankQID,
                    GranteeQID,
                    ContactQID,
                    CurrencyQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Where,
                    Keyword,
                    ref NoOfRecords);

            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in LG.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";

            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }
    }
}

