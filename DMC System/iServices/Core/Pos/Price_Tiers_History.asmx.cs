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
using System.Runtime.InteropServices;

namespace DMC_System.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for Price_Tiers_History
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Price_Tiers_History : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Price_Tiers_History()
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
            System.Guid? ItemQID = null;
            if (Data[0].Length != 0)
                ItemQID = new Guid(Data[0]);

            System.Guid? PriceQID = null;
            if (Data[1].Length != 0)
                PriceQID = new Guid(Data[1]);

            System.DateTime? FromDateTime = null;
            if (Data[2].Length != 0)
                FromDateTime = Convert.ToDateTime(Data[2]);

            System.DateTime? ToDateTime = null;
            if (Data[3].Length != 0)
                ToDateTime = Convert.ToDateTime(Data[3]);

            System.String BarCode = null;
            if (Data[4].Length != 0 && Data[4] != null)
                BarCode = Data[4];

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Int32? CopyID = null;
            if (Data[9].Length != 0)
                CopyID = Convert.ToInt32(Data[9]);

            System.Guid? CurrencyQID = null;
            if (Data[10].Length != 0)
                CurrencyQID = new Guid(Data[10]);
         
            System.Guid? iAccountQID = null;
            if (Data[11].Length != 0)
                iAccountQID = new Guid(Data[11]);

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

            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Price_Tiers_History.GetOrigin(
                    ItemQID,
                    PriceQID,
                    FromDateTime,
                    ToDateTime,
                    BarCode,                    
                    UomQID,
                    PackageQID,
                    ExtensionQID,
                    ValueQID,
                    CopyID,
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
            System.Guid? ItemQID = null;
            if (Data[0].Length != 0)
                ItemQID = new Guid(Data[0]);

            System.Guid? PriceQID = null;
            if (Data[1].Length != 0)
                PriceQID = new Guid(Data[1]);

            System.DateTime? FromDateTime = null;
            if (Data[2].Length != 0)
                FromDateTime = Convert.ToDateTime(Data[2]);

            System.DateTime? ToDateTime = null;
            if (Data[3].Length != 0)
                ToDateTime = Convert.ToDateTime(Data[3]);

            System.String BarCode = null;
            if (Data[4].Length != 0 && Data[4] != null)
                BarCode = Data[4];

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Int32? CopyID = null;
            if (Data[9].Length != 0)
                CopyID = Convert.ToInt32(Data[9]);

            System.Guid? CurrencyQID = null;
            if (Data[10].Length != 0)
                CurrencyQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            if (Data[11].Length != 0)
                iAccountQID = new Guid(Data[11]);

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

            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Price_Tiers_History.GetView(
                    ItemQID,
                    PriceQID,
                    FromDateTime,
                    ToDateTime,
                    BarCode,
                    UomQID,
                    PackageQID,
                    ExtensionQID,
                    ValueQID,
                    CopyID,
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
        public string POS_Price_Tiers_History_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? ItemQID = null;
            if (Data[0].Length != 0)
                ItemQID = new Guid(Data[0]);

            System.Guid? PriceQID = null;
            if (Data[1].Length != 0)
                PriceQID = new Guid(Data[1]);

            System.DateTime? FromDateTime = null;
            if (Data[2].Length != 0)
                FromDateTime = Convert.ToDateTime(Data[2]);

            System.DateTime? ToDateTime = null;
            if (Data[3].Length != 0)
                ToDateTime = Convert.ToDateTime(Data[3]);

            System.String BarCode = null;
            if (Data[4].Length != 0 && Data[4] != null)
                BarCode = Data[4];

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Int32? CopyID = null;
            if (Data[9].Length != 0)
                CopyID = Convert.ToInt32(Data[9]);

            System.Guid? CurrencyQID = null;
            if (Data[10].Length != 0)
                CurrencyQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[11].Length != 0)
                Top = Data[11];

            System.String Where = null;
            if (Data[12].Length != 0)
                Where = Data[12];


            System.String Keyword = null;
            if (Data[13].Length != 0)
                Keyword = Data[13];


            System.String Order = null;
            if (Data[14].Length != 0)
                Order = Data[14];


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

            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);


            #region Price_Tiers_History
            try
            {
                #region POS_Price_Tiers_History_Sp_Qry  
                Price_Tiers_History.POS_Price_Tiers_History_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ItemQID,
                                                    PriceQID,
                                                    FromDateTime,
                                                    ToDateTime,
                                                    BarCode,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    CopyID,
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


            foreach (System.Data.DataRow dr in Price_Tiers_History.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Price_Tiers_History.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("DateTime"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else if (dc.ColumnName.Contains("Price") || dc.ColumnName.Contains("Discount"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValueF2(data, Dec);
                    }
                    else
                        datastring = data.ToString();
                        row.Add(dc.ColumnName, datastring);
                    //row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = Price_Tiers_History.POS_Price_Tiers_History_Fn_Count(null,null,null,null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            Price_Tiers_History.POS_Price_Tiers_History_Sp_Qry
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            ItemQID,
            PriceQID,
            FromDateTime,
            ToDateTime,
            BarCode,
            UomQID,
            PackageQID,
            ExtensionQID,
            ValueQID,
            CopyID,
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
        public string POS_Price_Tiers_History_Current_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? ItemQID = null;
            if (Data[0].Length != 0)
                ItemQID = new Guid(Data[0]);

            System.Guid? PriceQID = null;
            if (Data[1].Length != 0)
                PriceQID = new Guid(Data[1]);

            System.DateTime? FromDateTime = null;
            if (Data[2].Length != 0)
                FromDateTime = Convert.ToDateTime(Data[2]);

            System.DateTime? ToDateTime = null;
            if (Data[3].Length != 0)
                ToDateTime = Convert.ToDateTime(Data[3]);

            System.String BarCode = null;
            if (Data[4].Length != 0 && Data[4] != null)
                BarCode = Data[4];

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Int32? CopyID = null;
            if (Data[9].Length != 0)
                CopyID = Convert.ToInt32(Data[9]);

            System.Guid? CurrencyQID = null;
            if (Data[10].Length != 0)
                CurrencyQID = new Guid(Data[10]);

            System.DateTime? CurrentDate = null;
            if (Data[11].Length != 0)
                CurrentDate = Convert.ToDateTime(Data[11]);
            
            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[12].Length != 0)
                Top = Data[12];

            System.String Where = null;
            if (Data[13].Length != 0)
                Where = Data[13];


            System.String Keyword = null;
            if (Data[14].Length != 0)
                Keyword = Data[14];


            System.String Order = null;
            if (Data[15].Length != 0)
                Order = Data[15];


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

            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);


            #region Price_Tiers_History
            try
            {
                #region POS_Price_Tiers_History_Current_Sp_Qry  
                Price_Tiers_History.POS_Price_Tiers_History_Current_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ItemQID,
                                                    PriceQID,
                                                    FromDateTime,
                                                    ToDateTime,
                                                    BarCode,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    CopyID,
                                                    CurrencyQID,
                                                    CurrentDate,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Price_Tiers_History.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Price_Tiers_History.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("DateTime"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else if (dc.ColumnName.Contains("Price") || dc.ColumnName.Contains("Discount"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValueF2(data, Dec);
                    }
                    else
                        datastring = data.ToString();
                    row.Add(dc.ColumnName, datastring);
                    //row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = Price_Tiers_History.POS_Price_Tiers_History_Fn_Count(null, null, null, null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            Price_Tiers_History.POS_Price_Tiers_History_Current_Sp_Qry
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            ItemQID,
            PriceQID,
            FromDateTime,
            ToDateTime,
            BarCode,
            UomQID,
            PackageQID,
            ExtensionQID,
            ValueQID,
            CopyID,
            CurrencyQID,
            CurrentDate,
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Top,
            Where,
            Keyword,
            Order);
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
        public string POS_Price_Tiers_History_Sp_Ins(string[] Credential, string[] Data)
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

            System.Guid? ItemQID = null;
            if (Data[0].Length != 0)
                ItemQID = new Guid(Data[0]);

            System.Guid? PriceQID = null;
            if (Data[1].Length != 0)
                PriceQID = new Guid(Data[1]);

            System.DateTime? FromDateTime = null;
            if (Data[2].Length != 0)
                FromDateTime = Convert.ToDateTime(Data[2]);

            System.DateTime? ToDateTime = null;
            if (Data[3].Length != 0)
                ToDateTime = Convert.ToDateTime(Data[3]);

            System.String BarCode = null;
            if (Data[4].Length != 0 && Data[4] != null)
                BarCode = Data[4];

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Int32? CopyID = null;
            if (Data[9].Length != 0)
                CopyID = Convert.ToInt32(Data[9]);

            System.Guid? CurrencyQID = null;
            if (Data[10].Length != 0)
                CurrencyQID = new Guid(Data[10]);

            System.Decimal? OldPrice = null;
            if (Data[11].Length != 0)
                OldPrice = Convert.ToDecimal(Data[11]);


            System.Decimal? Price = null;
            if (Data[12].Length != 0)
                Price = Convert.ToDecimal(Data[12]);


            System.Decimal? LocalPrice = null;
            if (Data[13].Length != 0)
                LocalPrice = Convert.ToDecimal(Data[13]);


            System.Decimal? MinimumPrice = null;
            if (Data[14].Length != 0)
                MinimumPrice = Convert.ToDecimal(Data[14]);


            System.Decimal? MaximumPrice = null;
            if (Data[15].Length != 0)
                MaximumPrice = Convert.ToDecimal(Data[15]);


            System.Decimal? MaximumDiscount = null;
            if (Data[16].Length != 0)
                MaximumDiscount = Convert.ToDecimal(Data[16]);


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "iPos-Price-Tiers-History";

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

            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);

            try
            {
                #region POS_Price_Tiers_History_Sp_Ins  
                Price_Tiers_History.POS_Price_Tiers_History_Sp_Ins(
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ItemQID,
                                                    PriceQID,
                                                    FromDateTime,
                                                    ToDateTime,
                                                    BarCode,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    CopyID,
                                                    CurrencyQID,
                                                    OldPrice,
                                                    Price,
                                                    LocalPrice,
                                                    MinimumPrice,
                                                    MaximumPrice,
                                                    MaximumDiscount,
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
            result += Get_POS_Price_Tiers_History_Qry(ItemQID, PriceQID, FromDateTime,ToDateTime);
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
                case "ItemQID": result = true; break;
                case "PriceQID": result = true; break;
                case "FromDateTime": result = true; break;
                case "ToDateTime": result = true; break;
                case "BarCode": result = true; break;
                case "UomQID": result = true; break;
                case "PackageQID": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "CopyID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "OldPrice": result = true; break;
                case "Price": result = true; break;
                case "LocalPrice": result = true; break;
                case "MinimumPrice": result = true; break;
                case "MaximumPrice": result = true; break;
                case "MaximumDiscount": result = true; break;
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
                case "PriceQID_Description": result = true; break;
                case "Price_iUID": result = true; break;
                case "BarCode_BarCode": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "CopyID_OriginNumber": result = true; break;
                case "ValueQID_iEntryTime": result = true; break;
                case "PackageQID_iEntryTime": result = true; break;
                case "UomQID_iEntryTime": result = true; break;
                case "ItemQID_Name": result = true; break;
                case "Item_iUID": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "UomQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        string Get_POS_Price_Tiers_History_Qry(System.Guid? ItemQID, System.Guid? PriceQID, System.DateTime? FromDateTime, System.DateTime? ToDateTime)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.String BarCode = null;
            System.Guid? UomQID = null;
            System.Guid? PackageQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
            System.Int32? CopyID = null;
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
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            //if (HttpContext.Current.Session["iAcc"] == null)
            //{
            //    result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
            //    return result;
            //}
            //else
            //{
            //    iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //}
            //iAccountQID = (Guid)iAcc["iQID"];
            //#endregion

            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);

            #region GetPrice_Tiers_History
            
                Price_Tiers_History.POS_Price_Tiers_History_Sp_Qry(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                    ItemQID,
                                    PriceQID,
                                    FromDateTime,
                                    ToDateTime,
                                    BarCode,
                                    UomQID,
                                    PackageQID,
                                    ExtensionQID,
                                    ValueQID,
                                    CopyID,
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

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Price_Tiers_History.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Price_Tiers_History.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("DateTime"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else if (dc.ColumnName.Contains("Price") || dc.ColumnName.Contains("Discount"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValueF2(data, Dec);
                    }
                    else
                        datastring = data.ToString();
                    row.Add(dc.ColumnName, datastring);
                }
                    rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }
    }
}
