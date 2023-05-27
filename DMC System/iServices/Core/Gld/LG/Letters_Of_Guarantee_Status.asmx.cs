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
    /// Summary description for Letters_Of_Guarantee_Status
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Letters_Of_Guarantee_Status : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Letters_Of_Guarantee_Status()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "LetterQID": result = true; break;
                case "SID": result = true; break;
                case "StatusDate": result = true; break;
                case "iUID": result = true; break;
                case "CycleQID": result = true; break;
                case "StatusID": result = true; break;
                case "AccountantQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Exchange": result = true; break;
                case "ExchangeValue": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "ValueText": result = true; break;
                case "LocalValueText": result = true; break;
                case "Notes": result = true; break;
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
                case "StatusID_Name": result = true; break;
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

            System.Guid? LetterQID = null;
            if (Data[0].Length != 0)
                LetterQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? CycleQID = null;
            if (Data[2].Length != 0)
                CycleQID = new Guid(Data[2]);

            System.Int32? StatusID = null;
            if (Data[3].Length != 0)
                StatusID = Convert.ToInt32(Data[3]);

            System.Guid? AccountantQID = null;
            if (Data[4].Length != 0)
                AccountantQID = new Guid(Data[4]);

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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status LG_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = LG_Status.GetOrigin(
                    LetterQID,
                    SID,
                    CycleQID,
                    StatusID,
                    AccountantQID,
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

            System.Guid? CycleQID = null;
            if (Data[0].Length != 0)
                CycleQID = new Guid(Data[0]);

            System.Int32? StatusID = null;
            if (Data[1].Length != 0)
                StatusID = Convert.ToInt32(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;
            if (Data[3].Length != 0)
                iAccountQID = new Guid(Data[3]);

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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status LG_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Cycle_Status(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;
            try
            {
                dataTable = LG_Status.GetView(
                    CycleQID,
                    StatusID,
                    AccountantQID,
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
        public string iGld_Letters_Of_Guarantee_Status_Qry(string[] Credential, string[] Data)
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
            
            System.Guid? LetterQID = null;
            if (Data[0].Length != 0)
                LetterQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? CycleQID = null;
            if (Data[2].Length != 0)
                CycleQID = new Guid(Data[2]);

            System.Int32? StatusID = null;
            if (Data[3].Length != 0)
                StatusID = Convert.ToInt32(Data[3]);

            System.Guid? AccountantQID = null;
            if (Data[4].Length != 0)
                AccountantQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;

            System.String iUser = null;
            if (Data[7].Length != 0)
                iUser = Data[7];

            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[10].Length != 0)
                Top = Data[10];

            System.String Where = null;
            if (Data[11].Length != 0)
                Where = Data[11];

            System.String Keyword = null;
            if (Data[12].Length != 0)
                Keyword = Data[12];

            System.String Order = null;
            if (Data[13].Length != 0)
                Order = Data[13];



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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status LG_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status(Hallmark);

            try
            {
                LG_Status.iGld_Letters_Of_Guarantee_Status_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    LetterQID,
                    SID,
                    CycleQID,
                    StatusID,
                    AccountantQID,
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
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message.Replace("\n", "").Replace("\r", "") + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in LG_Status.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Status.Columns)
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
        public string iGld_Letters_Of_Guarantee_Status_Ins(string[] Credential, string[] Data)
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

            System.Guid? LetterQID = null;
            if (Data[0].Length != 0)
                LetterQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.DateTime? StatusDate = null;
            if (Data[2].Length != 0)
                StatusDate = Convert.ToDateTime(Data[2]);

            System.String iUID = null;
            if (Data[3].Length != 0)
                iUID = Data[3];

            System.Guid? CycleQID = null;
            if (Data[4].Length != 0)
                CycleQID = new Guid(Data[4]);

            System.Int32? StatusID = null;
            if (Data[5].Length != 0)
                StatusID = Convert.ToInt32(Data[5]);

            System.Guid? AccountantQID = null;
            if (Data[6].Length != 0)
                AccountantQID = new Guid(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);


            System.Byte? Exchange = null;
            if (Data[8].Length != 0)
                Exchange = Convert.ToByte(Data[8]);

            System.Decimal? ExchangeValue = null;
            if (Data[9].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[9]);

            System.Decimal? Value = null;
            if (Data[10].Length != 0)
                Value = Convert.ToDecimal(Data[10]);

            System.Decimal? LocalValue = null;
            if (Data[11].Length != 0)
                LocalValue = Convert.ToDecimal(Data[11]);

            System.String ValueText = null;
            if (Data[12].Length != 0)
                ValueText = Data[12];

            System.String LocalValueText = null;
            if (Data[13].Length != 0)
                LocalValueText = Data[13];

            System.String Notes = null;
            if (Data[14].Length != 0)
                Notes = Data[14];

            System.String Impact = null;
            if (Data[15].Length != 0)
                Impact = Data[15];

            System.Boolean? IsFinished = null;
            if (Data[16].Length != 0)
                IsFinished = Convert.ToBoolean(Data[16]);

            System.Guid? iAccountQID = null;

            System.String iEntry = null;
            if (Data[17].Length != 0)
                iEntry = Data[17];

            System.DateTime? iEntryTime = null;
            if (Data[18].Length != 0)
                iEntryTime = Convert.ToDateTime(Data[18]);


            System.String iEntrySystem = null;
            if (Data[19].Length != 0)
                iEntrySystem = Data[19];


            System.String iEntryDevice = null;
            if (Data[20].Length != 0)
                iEntryDevice = Data[20];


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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status LG_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status(Hallmark);

            try
            {
                LG_Status.iGld_Letters_Of_Guarantee_Status_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    LetterQID,
                    ref SID,
                    StatusDate,
                    iUID,
                    CycleQID,
                    StatusID,
                    AccountantQID,
                    CurrencyQID,
                    Exchange,
                    ExchangeValue,
                    Value,
                    LocalValue,
                    ValueText,
                    LocalValueText,
                    Notes,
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
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            if (!String.IsNullOrEmpty(result))
            {
                iMessageText = iMessageText.Replace("\n", "").Replace("\r", "");
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_LG_Status_Qry(SID);
            result += "\n}";
            return result;
        }

        string Get_iGld_LG_Status_Qry(System.Int32? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? LetterQID = null;
           
            System.Guid? CycleQID = null;
            System.Int32? StatusID = null;
            System.Guid? AccountantQID = null;
            System.Guid? CurrencyQID = null;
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
            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status LG_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status(Hallmark);
            try
            {
                LG_Status.iGld_Letters_Of_Guarantee_Status_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    LetterQID,
                    SID,
                    CycleQID,
                    StatusID,
                    AccountantQID,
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


            foreach (System.Data.DataRow dr in LG_Status.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Status.Columns)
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
        public string iGld_Letters_Of_Guarantee_Status_upd(string[] Credential, string[] Data)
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

            System.Guid? LetterQID = null;
            if (Data[0].Length != 0)
                LetterQID = new Guid(Data[0]);

            System.Guid? LetterQIDOld = null;
            if (Data[0].Length != 0)
                LetterQIDOld = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Int32? SIDOld = null;
            if (Data[1].Length != 0)
                SIDOld = Convert.ToInt32(Data[1]);

            System.DateTime? StatusDate = null;
            if (Data[2].Length != 0)
                StatusDate = Convert.ToDateTime(Data[2]);

            System.String iUID = null;
            if (Data[3].Length != 0)
                iUID = Data[3];

            System.Guid? CycleQID = null;
            if (Data[4].Length != 0)
                CycleQID = new Guid(Data[4]);

            System.Int32? StatusID = null;
            if (Data[5].Length != 0)
                StatusID = Convert.ToInt32(Data[5]);

            System.Guid? AccountantQID = null;
            if (Data[6].Length != 0)
                AccountantQID = new Guid(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);


            System.Byte? Exchange = null;
            if (Data[8].Length != 0)
                Exchange = Convert.ToByte(Data[8]);

            System.Decimal? ExchangeValue = null;
            if (Data[9].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[9]);

            System.Decimal? Value = null;
            if (Data[10].Length != 0)
                Value = Convert.ToDecimal(Data[10]);

            System.Decimal? LocalValue = null;
            if (Data[11].Length != 0)
                LocalValue = Convert.ToDecimal(Data[11]);

            System.String ValueText = null;
            if (Data[12].Length != 0)
                ValueText = Data[12];

            System.String LocalValueText = null;
            if (Data[13].Length != 0)
                LocalValueText = Data[13];

            System.String Notes = null;
            if (Data[14].Length != 0)
                Notes = Data[14];

            System.String Impact = null;
            if (Data[15].Length != 0)
                Impact = Data[15];

            System.Boolean? IsFinished = null;
            if (Data[16].Length != 0)
                IsFinished = Convert.ToBoolean(Data[16]);

            System.Guid? iAccountQID = null;

            System.String iModify = null;
            if (Data[17].Length != 0)
                iModify = Data[17];

            System.DateTime? iModifyTime = null;
            if (Data[18].Length != 0)
                iModifyTime = Convert.ToDateTime(Data[18]);


            System.String iModifySystem = null;
            if (Data[19].Length != 0)
                iModifySystem = Data[19];


            System.String iModifyDevice = null;
            if (Data[20].Length != 0)
                iModifyDevice = Data[20];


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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status LG_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status(Hallmark);

            try
            {
                LG_Status.iGld_Letters_Of_Guarantee_Status_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    LetterQID,
                    LetterQIDOld,
                    SID,
                    SIDOld,
                    StatusDate,
                    iUID,
                    CycleQID,
                    StatusID,
                    AccountantQID,
                    CurrencyQID,
                    Exchange,
                    ExchangeValue,
                    Value,
                    LocalValue,
                    ValueText,
                    LocalValueText,
                    Notes,
                    Impact,
                    IsFinished,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText) ;
                iMessageText = "Number of effected rows is " + LG_Status.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in LG_Status.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Status.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_LG_Status_Qry(SID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Letters_Of_Guarantee_Status_del(string[] Credential, string[] Data)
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

            System.Guid? LetterQID = null;
            if (Data[0].Length != 0)
                LetterQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;

            if (Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[2]);

            System.Int32? iReference = null;
            if (Data[3].Length != 0)
                iReference = Convert.ToInt32(Data[3]);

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
            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status LG_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status(Hallmark);

            try
            {
                LG_Status.iGld_Letters_Of_Guarantee_Status_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    LetterQID,
                    SID,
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


            foreach (System.Data.DataRow dr in LG_Status.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Status.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            if (!String.IsNullOrEmpty(result))
            {
                iMessageText = iMessageText.Replace("\n", "").Replace("\r", "");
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
        public string iGld_Letters_Of_Guarantee_Status_Qry_count(string[] Credential, string[] Data)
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

            System.Guid? LetterQID = null;
            if (Data[0].Length != 0)
                LetterQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? CycleQID = null;
            if (Data[2].Length != 0)
                CycleQID = new Guid(Data[2]);

            System.Int32? StatusID = null;
            if (Data[3].Length != 0)
                StatusID = Convert.ToInt32(Data[3]);

            System.Guid? AccountantQID = null;
            if (Data[4].Length != 0)
                AccountantQID = new Guid(Data[4]);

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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status LG_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status(Hallmark);

            try
            {
                LG_Status.iGld_Letters_Of_Guarantee_Status_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    LetterQID,
                    SID,
                    CycleQID,
                    StatusID,
                    AccountantQID,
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

            foreach (System.Data.DataRow dr in LG_Status.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in LG_Status.Columns)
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

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Letters_Of_Guarantee_Status_Finish(string[] Credential, string[] Data)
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

            System.Guid? LetterQID = null;
            if (Data[0].Length != 0)
                LetterQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);


            System.Guid? iAccountQID = null;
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

            iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status LG_Status = new iCore.Gld.LG.iGld_Letters_Of_Guarantee_Status(Hallmark);
            try
            {
                LG_Status.iGld_Letters_Of_Guarantee_Status_Sp_Finish(
                    iSession,
                    iLang,
                    ref iProcess,
                    LetterQID,
                    SID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            if (!String.IsNullOrEmpty(result))
            {
                iMessageText = iMessageText.Replace("\n", "").Replace("\r", "");
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_LG_Status_Qry(SID);
            result += "\n}";
            return result;
        }

    }
}
