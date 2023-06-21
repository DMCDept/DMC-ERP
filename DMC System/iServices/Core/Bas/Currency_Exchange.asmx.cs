using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Bas
{
    /// <summary>
    /// Summary description for Account_Analytical_Units
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Currency_Exchange : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public string NoofRecord { get; private set; }

        public Currency_Exchange()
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

            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? ToCurrencyQID = null;
            if (Data[1].Length != 0)
                ToCurrencyQID = new Guid(Data[1]);

            System.DateTime? Date = null;
            if (Data[2].Length != 0)
                Date = Convert.ToDateTime(Data[2]);

            System.Byte? Exchange = null;
            if (Data[3].Length != 0)
                Exchange = Convert.ToByte(Data[3]);

            System.Guid? iAccountQID = null;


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

            iCore.Bas.iBas_Currency_Exchange Currency_Exchange = new iCore.Bas.iBas_Currency_Exchange(Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Currency_Exchange.GetOrigin(
                    CurrencyQID,
                    ToCurrencyQID,
                    Date,
                    Exchange,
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

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "CurrencyQID": result = true; break;
                case "ToCurrencyQID": result = true; break;
                case "Date": result = true; break;
                case "Exchange": result = true; break;
                case "AdjustValue": result = true; break;
                case "BankBuyPrice": result = true; break;
                case "BankSalePrice": result = true; break;
                case "ComputeBuyPrice": result = true; break;
                case "ComputeSalePrice": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "iLangCurrencyQID_Name": result = true; break;
                case "ToCurrencyQID_Name": result = true; break;
                case "iLangToCurrencyQID_Name": result = true; break;
                default: result = false; break;
            }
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
            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? ToCurrencyQID = null;
            if (Data[1].Length != 0)
                ToCurrencyQID = new Guid(Data[1]);

            System.DateTime? Date = null;
            if (Data[2].Length != 0)
                Date = Convert.ToDateTime(Data[2]);

            System.Byte? Exchange = null;
            if (Data[3].Length != 0)
                Exchange = Convert.ToByte(Data[3]);

            System.Guid? iAccountQID = null;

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

            iCore.Bas.iBas_Currency_Exchange Currency_Exchange = new iCore.Bas.iBas_Currency_Exchange(Hallmark);

            string iMessageText = "";
            //System.Data.DataTable dataTable = null;

            try
            {
                Currency_Exchange.GetView(
                    CurrencyQID,
                    ToCurrencyQID,
                    Date,
                    Exchange,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + Currency_Exchange.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Currency_Exchange.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Currency_Exchange.Columns)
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
        public string iBas_Currency_Exchange_Qry(string[] Credential, string[] Data)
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

            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? ToCurrencyQID = null;
            if (Data[1].Length != 0)
                ToCurrencyQID = new Guid(Data[1]);

            System.DateTime? Date = null;
            if (Data[2].Length != 0)
                Date = Convert.ToDateTime(Data[2]);

            System.Byte? Exchange = null;
            if (Data[3].Length != 0)
                Exchange = Convert.ToByte(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[4].Length != 0)
                Top = Data[4];

            System.String Where = null;
            if (Data[5].Length != 0)
                Where = Data[5];

            System.String Keyword = null;
            if (Data[6].Length != 0)
                Keyword = Data[6];

            System.String Order = null;
            if (Data[7].Length != 0)
                Order = Data[7];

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

            iCore.Bas.iBas_Currency_Exchange Currency_Exchange = new iCore.Bas.iBas_Currency_Exchange(Hallmark);


            try
            {
                Currency_Exchange.iBas_Currency_Exchange_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             CurrencyQID,
             ToCurrencyQID,
             Date,
             Exchange,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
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


            foreach (System.Data.DataRow dr in Currency_Exchange.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Currency_Exchange.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Date"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else
                        datastring = data.ToString();

                    row.Add(dc.ColumnName, datastring);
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
        public string iBas_Currency_Exchange_Qry_Count(string[] Credential, string[] Data)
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


            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? ToCurrencyQID = null;
            if (Data[1].Length != 0)
                ToCurrencyQID = new Guid(Data[1]);

            System.DateTime? Date = null;
            if (Data[2].Length != 0)
                Date = Convert.ToDateTime(Data[2]);

            System.Byte? Exchange = null;
            if (Data[3].Length != 0)
                Exchange = Convert.ToByte(Data[3]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];


            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];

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

            iCore.Bas.iBas_Currency_Exchange Currency_Exchange = new iCore.Bas.iBas_Currency_Exchange(Hallmark);

            try
            {
                Currency_Exchange.iBas_Currency_Exchange_Sp_Qry_Count(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
            CurrencyQID,
             ToCurrencyQID,
             Date,
             Exchange,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Where,
             Keyword,
             ref NoOfRecords);
                iMessageText = "Number of effected rows is " + NoOfRecords.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";

            return NoOfRecords.ToString();

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iBas_Currency_Exchange_Ins(string[] Credential, string[] Data)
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
            //System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? ToCurrencyQID = null;
            if (Data[1].Length != 0)
                ToCurrencyQID = new Guid(Data[1]);

            System.DateTime? Date = null;
            if (Data[2].Length != 0)
            {
                string[] dt = (Data[2].Split('/'));
                int m = Convert.ToInt32(dt[0]);
                int d = Convert.ToInt32(dt[1]);
                int y = Convert.ToInt32(dt[2]);
                Date = new DateTime(y, m, d);
            }

            System.Byte? Exchange = null;
            if (Data[3].Length != 0)
                Exchange = Convert.ToByte(Data[3]);

            System.Decimal? AdjustValue = null;
            if (Data[4].Length != 0)
                AdjustValue = Convert.ToDecimal(Data[4]);

            System.Decimal? BankBuyPrice = null;
            if (Data[5].Length != 0)
                BankBuyPrice = Convert.ToDecimal(Data[5]);

            System.Decimal? BankSalePrice = null;
            if (Data[6].Length != 0)
                BankSalePrice = Convert.ToDecimal(Data[6]);

            System.Decimal? ComputeBuyPrice = null;
            if (Data[7].Length != 0)
                ComputeBuyPrice = Convert.ToDecimal(Data[7]);

            System.Decimal? ComputeSalePrice = null;
            if (Data[8].Length != 0)
                ComputeSalePrice = Convert.ToDecimal(Data[8]);


            System.Guid? iAccountQID = null;

            System.String iEntry = null;
            if (Data[9].Length != 0)
                iEntry = Data[9];

            System.DateTime? iEntryTime = null;
            if (Data[10].Length != 0)
                iEntryTime = Convert.ToDateTime(Data[10]);

            System.String iEntrySystem = null;
            if (Data[11].Length != 0)
                iEntrySystem = Data[11];

            System.String iEntryDevice = null;
            if (Data[12].Length != 0)
                iEntryDevice = Data[12];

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

            iCore.Bas.iBas_Currency_Exchange Currency_Exchange = new iCore.Bas.iBas_Currency_Exchange(Hallmark);

            try
            {
                Currency_Exchange.iBas_Currency_Exchange_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             CurrencyQID,
             ToCurrencyQID,
             Date,
             Exchange,
             AdjustValue,
             BankBuyPrice,
             BankSalePrice,
             ComputeBuyPrice,
             ComputeSalePrice,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + Currency_Exchange.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iBas_Currency_Exchange_Qry(CurrencyQID, ToCurrencyQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iBas_Currency_Exchange_Upd(string[] Credential, string[] Data)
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

            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? CurrencyQIDOld = null;
            if (Data[1].Length != 0)
                CurrencyQIDOld = new Guid(Data[1]);

            System.Guid? ToCurrencyQID = null;
            if (Data[2].Length != 0)
                ToCurrencyQID = new Guid(Data[2]);

            System.Guid? ToCurrencyQIDOld = null;
            if (Data[3].Length != 0)
                ToCurrencyQIDOld = new Guid(Data[3]);

            System.DateTime? Date = null;
            if (Data[4].Length != 0)
                Date = Convert.ToDateTime(Data[4]);

            System.DateTime? DateOld = null;
            if (Data[5].Length != 0)
                DateOld = Convert.ToDateTime(Data[5]);

            System.Byte? Exchange = null;
            if (Data[6].Length != 0)
                Exchange = Convert.ToByte(Data[6]);

            System.Byte? ExchangeOld = null;
            if (Data[7].Length != 0)
                ExchangeOld = Convert.ToByte(Data[7]);

            System.Decimal? AdjustValue = null;
            if (Data[8].Length != 0)
                AdjustValue = Convert.ToDecimal(Data[8]);

            System.Decimal? BankBuyPrice = null;
            if (Data[9].Length != 0)
                BankBuyPrice = Convert.ToDecimal(Data[9]);

            System.Decimal? BankSalePrice = null;
            if (Data[10].Length != 0)
                BankSalePrice = Convert.ToDecimal(Data[10]);

            System.Decimal? ComputeBuyPrice = null;
            if (Data[11].Length != 0)
                ComputeBuyPrice = Convert.ToDecimal(Data[11]);

            System.Decimal? ComputeSalePrice = null;
            if (Data[12].Length != 0)
                ComputeSalePrice = Convert.ToDecimal(Data[12]);

            System.Guid? iAccountQID = null;

            System.String iModify = null;
            if (Data[13].Length != 0)
                iModify = Data[13];

            System.DateTime? iModifyTime = null;
            if (Data[14].Length != 0)
                iModifyTime = Convert.ToDateTime(Data[14]);

            System.String iModifySystem = null;
            if (Data[15].Length != 0)
                iModifySystem = Data[15];

            System.String iModifyDevice = null;
            if (Data[16].Length != 0)
                iModifyDevice = Data[16];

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

            iCore.Bas.iBas_Currency_Exchange Currency_Exchange = new iCore.Bas.iBas_Currency_Exchange(Hallmark);

            try
            {
                Currency_Exchange.iBas_Currency_Exchange_Sp_Upd(
                    iSession,
             iLang,
             ref iProcess,
             CurrencyQID,
             CurrencyQIDOld,
             ToCurrencyQID,
             ToCurrencyQIDOld,
             Date,
             DateOld,
             Exchange,
             ExchangeOld,
             AdjustValue,
             BankBuyPrice,
             BankSalePrice,
             ComputeBuyPrice,
             ComputeSalePrice,
             iAccountQID,
             iModify,
             iModifyTime,
             iModifySystem,
             iModifyDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + Currency_Exchange.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Currency_Exchange.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Currency_Exchange.Columns)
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
        public string iBas_Currency_Exchange_Del(string[] Credential, string[] Data)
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

            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? ToCurrencyQID = null;
            if (Data[1].Length != 0)
                ToCurrencyQID = new Guid(Data[1]);

            System.DateTime? Date = null;
            if (Data[2].Length != 0)
                Date = Convert.ToDateTime(Data[2]);

            System.Byte? Exchange = null;
            if (Data[3].Length != 0)
                Exchange = Convert.ToByte(Data[3]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[4].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[4]);

            System.Int32? iReference = null;
            if (Data[5].Length != 0)
                iReference = Convert.ToInt32(Data[5]);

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

            iCore.Bas.iBas_Currency_Exchange Currency_Exchange = new iCore.Bas.iBas_Currency_Exchange(Hallmark);

            try
            {
                Currency_Exchange.iBas_Currency_Exchange_Sp_Del(
            iSession,
            iLang,
            ref iProcess,
            CurrencyQID,
             ToCurrencyQID,
             Date,
             Exchange,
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


            foreach (System.Data.DataRow dr in Currency_Exchange.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Currency_Exchange.Columns)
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


        string Get_iBas_Currency_Exchange_Qry(System.Guid? CurrencyQID, System.Guid? ToCurrencyQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);


            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            // System.Guid? ChartQID = null;
            System.DateTime? Date = null;
            System.Byte? Exchange = null;
            System.Guid? iAccountQID = null;
            System.String iUser = HttpContext.Current.User.Identity.Name;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Bas.iBas_Currency_Exchange Currency_Exchange = new iCore.Bas.iBas_Currency_Exchange(Hallmark);

            Currency_Exchange.iBas_Currency_Exchange_Sp_Qry(

              ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             CurrencyQID,
             ToCurrencyQID,
             Date,
             Exchange,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Currency_Exchange.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Currency_Exchange.Columns)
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
