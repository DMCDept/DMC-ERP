using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;


namespace DMC_System.iServices.Core.Wrm
{
    /// <summary>
    /// Summary description for Transaction_Products
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transaction_Products : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transaction_Products()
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
            //UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[5].Length != 0)
                RootQID = new Guid(Data[5]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt16(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);

            System.Guid? iAccountQID = null;
            if (Data[21].Length != 0)
                iAccountQID = new Guid(Data[21]);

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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = transaction_Products.GetOrigin(WarehouseQID,
                    TransactionQID,
                    SID, BarCode,
                    ProductQID,
                    KitQID,
                    RootQID,
                    CopySID,
                    UomQID,
                    PackageQID,
                    ExtensionQID,
                    ValueQID,
                    BatchQID,
                    BatchSID,
                    RepQID,
                    GranteeQID,
                    ImpactWarehouseQID,
                    ImpactQID,
                    SourceSID,
                    KeeperQID,
                    ConfirmKeeperQID,
                    iAccountQID);
                #endregion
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
            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[6].Length != 0)
                RootQID = new Guid(Data[6]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt16(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);

            System.Guid? iAccountQID = null;
            if (Data[21].Length != 0)
                iAccountQID = new Guid(Data[21]);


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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                transaction_Products.GetView(WarehouseQID,
                    TransactionQID,
                    SID, BarCode,
                    ProductQID,
                    KitQID,
                    RootQID,
                    CopySID,
                    UomQID,
                    PackageQID,
                    ExtensionQID,
                    ValueQID,
                    BatchQID,
                    BatchSID,
                    RepQID,
                    GranteeQID,
                    ImpactWarehouseQID,
                    ImpactQID,
                    SourceSID,
                    KeeperQID,
                    ConfirmKeeperQID,
                    iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + transaction_Products.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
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
        public string iWrm_Balances_Local_Transaction_Products_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data.Length > 0 && Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data.Length > 1 && Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? BalanceWarehouseQID = null;
            if (Data.Length > 2 && Data[2].Length != 0)
                BalanceWarehouseQID = new Guid(Data[2]);

            System.String Method = null;
            if (Data.Length > 3 && Data[3].Length != 0)
                Method = Data[3];

            System.Int32? BalanceSID = null;
            if (Data.Length > 4 && Data[4].Length != 0)
                BalanceSID = Convert.ToInt16(Data[4]);

            System.Guid? WarehouseQID = null;
            if (Data.Length > 5 && Data[5].Length != 0)
                WarehouseQID = new Guid(Data[5]);

            System.Guid? TransactionQID = null;
            if (Data.Length > 6 && Data[6].Length != 0)
                TransactionQID = new Guid(Data[6]);

            System.Int32? SID = null;
            if (Data.Length > 7 && Data[7].Length != 0)
                SID = Convert.ToInt32(Data[7]);

            System.String BarCode = null;
            if (Data.Length > 8 && Data[8].Length != 0)
                BarCode = Data[8];

            System.Guid? ProductQID = null;
            if (Data.Length > 9 && Data[9].Length != 0)
                ProductQID = new Guid(Data[9]);

            System.Guid? KitQID = null;
            if (Data.Length > 10 && Data[10].Length != 0)
                KitQID = new Guid(Data[10]);

            System.Guid? RootQID = null;
            if (Data.Length > 11 && Data[11].Length != 0)
                RootQID = new Guid(Data[11]);

            System.Int32? CopySID = null;
            if (Data.Length > 12 && Data[12].Length != 0)
                CopySID = Convert.ToInt16(Data[12]);

            System.Guid? UomQID = null;
            if (Data.Length > 13 && Data[13].Length != 0)
                UomQID = new Guid(Data[13]);

            System.Guid? PackageQID = null;
            if (Data.Length > 14 && Data[14].Length != 0)
                PackageQID = new Guid(Data[14]);

            System.Guid? ExtensionQID = null;
            if (Data.Length > 15 && Data[15].Length != 0)
                ExtensionQID = new Guid(Data[15]);

            System.Guid? ValueQID = null;
            if (Data.Length > 16 && Data[16].Length != 0)
                ValueQID = new Guid(Data[16]);

            System.Guid? BatchQID = null;
            if (Data.Length > 17 && Data[17].Length != 0)
                BatchQID = new Guid(Data[17]);

            System.Int32? BatchSID = null;
            if (Data.Length > 18 && Data[18].Length != 0)
                BatchSID = Convert.ToInt16(Data[18]);

            System.Guid? RepQID = null;
            if (Data.Length > 19 && Data[19].Length != 0)
                RepQID = new Guid(Data[19]);

            System.Guid? GranteeQID = null;
            if (Data.Length > 20 && Data[20].Length != 0)
                GranteeQID = new Guid(Data[20]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data.Length > 21 && Data[21].Length != 0)
                ImpactWarehouseQID = new Guid(Data[21]);

            System.Guid? ImpactQID = null;
            if (Data.Length > 23 && Data[23].Length != 0)
                ImpactQID = new Guid(Data[23]);

            System.Guid? KeeperQID = null;
            if (Data.Length > 24 && !string.IsNullOrEmpty(Data[24]))
            {
                try
                {
                    KeeperQID = new Guid(Data[24]);
                }
                catch (FormatException)
                {
                    // التعامل مع الخطأ إذا كانت القيمة غير صحيحة
                    Console.WriteLine("القيمة في Data[24] ليست بصيغة Guid صحيحة.");
                }
            }

            System.Guid? ConfirmKeeperQID = null;
            if (Data.Length > 25 && !string.IsNullOrEmpty(Data[25]))
            {
                try
                {
                    ConfirmKeeperQID = new Guid(Data[25]);
                }
                catch (FormatException)
                {
                    // التعامل مع الخطأ إذا كانت القيمة غير صحيحة
                    Console.WriteLine("القيمة في Data[25] ليست بصيغة Guid صحيحة.");
                }
            }

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data.Length > 26 && Data[26].Length != 0)
                Top = Data[26];

            System.String Where = null;
            if (Data.Length > 27 && Data[27].Length != 0)
                Where = Data[27];

            System.String Keyword = null;
            if (Data.Length > 28 && Data[28].Length != 0)
                Keyword = Data[28];

            System.String Order = null;
            if (Data.Length > 29 && Data[29].Length != 0)
                Order = Data[29];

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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);

            #region Transaction_Products
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry  
                 transaction_Products.iWrm_Balances_Local_Transaction_Products_Sp_Qry(
                    iSession,
                    iLang,
                    ref iProcess,
                    YearQID,
                    PeriodQID,
                    BalanceWarehouseQID,
                    Method,
                    BalanceSID,
                    WarehouseQID,
                    TransactionQID,
                    SID,
                    BarCode,
                    ProductQID,// Argument 10: ProductQID should be here
                    KitQID, // Argument 11: KitQID should be here
                    RootQID, // Argument 12: RootQID should be here
                    CopySID,
                    UomQID,
                    PackageQID,
                    ExtensionQID,
                    ValueQID,
                    BatchQID,
                    BatchSID,
                    RepQID,
                    GranteeQID,
                    ImpactWarehouseQID,
                    ImpactQID,
                    KeeperQID,
                    ConfirmKeeperQID,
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
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                //foreach (System.Data.DataColumn dc in transaction_Products.Columns)
                //{
                //    if (!Accept(dc.ColumnName))
                //        continue;
                //    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                //}


                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                    {
                        Dec = System.Convert.ToByte(data);
                    }
                    else if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Cost") || dc.ColumnName.Contains("LocalImpactUnitCost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 1);
                    }
                    else if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate") || dc.ColumnName.Contains("ExpiredDate"))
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

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            #region TableLocalizations
            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Balances_Local_Transaction_Products]", WarehouseQID, TransactionQID, null, SID, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (SID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
          //      result += ",\"TotalRecordsNo\":";
          //      result += TotalRecordsNo.ToString();
          //      result += ",\"RecordsNo\":";
          //     result += RecordsNo.ToString();
          //      result += ",\"ResultOfRecords\":";
          ////      result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Products_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[5].Length != 0)
                RootQID = new Guid(Data[5]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt16(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[21].Length != 0)
                Top = Data[21];

            System.String Where = null;
            if (Data[22].Length != 0)
                Where = Data[22];


            System.String Keyword = null;
            if (Data[23].Length != 0)
                Keyword = Data[23];


            System.String Order = null;
            if (Data[24].Length != 0)
                Order = Data[24];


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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            #region Transaction_Products
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    TransactionQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    KitQID,
                                                    RootQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    SourceSID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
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

            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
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
                    else if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Cost") || dc.ColumnName.Contains("UnitCost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 1);
                    }
                    else if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate") || dc.ColumnName.Contains("ExpiredDate"))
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
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Products_Fn_Count  
                TotalRecordsNo = transaction_Products.iWrm_Transaction_Products_Fn_Count(WarehouseQID, TransactionQID, SID);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID,
                                    SID,
                                    BarCode,
                                    ProductQID,
                                    KitQID,
                                    RootQID,
                                    CopySID,
                                    UomQID,
                                    PackageQID,
                                    ExtensionQID,
                                    ValueQID,
                                    BatchQID,
                                    BatchSID,
                                    RepQID,
                                    GranteeQID,
                                    ImpactWarehouseQID,
                                    ImpactQID,
                                    SourceSID,
                                    KeeperQID,
                                    ConfirmKeeperQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            #region TableLocalizations
            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Transaction_Products]", WarehouseQID, TransactionQID, null, SID, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (SID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Products_Sp_Qry_Closed(string[] Credential, string[] Data)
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

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[6].Length != 0)
                RootQID = new Guid(Data[6]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt16(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[21].Length != 0)
                Top = Data[21];

            System.String Where = null;
            if (Data[22].Length != 0)
                Where = Data[22];


            System.String Keyword = null;
            if (Data[23].Length != 0)
                Keyword = Data[23];


            System.String Order = null;
            if (Data[24].Length != 0)
                Order = Data[24];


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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            #region Transaction_Products
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Closed  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Closed(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    TransactionQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    KitQID,
                                                    RootQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    SourceSID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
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
                    else if (dc.ColumnName.Contains("Balance") ||
                        dc.ColumnName.Contains("Quantity") || 
                        dc.ColumnName.Contains("OnHand") || 
                        dc.ColumnName.Contains("Value") || 
                        dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate") || dc.ColumnName.Contains("ExpiredDate"))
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
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Products_Fn_Count  
                TotalRecordsNo = transaction_Products.iWrm_Transaction_Products_Fn_Count(null, null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID,
                                    SID,
                                    BarCode,
                                    ProductQID,
                                    KitQID,
                                    RootQID,
                                    CopySID,
                                    UomQID,
                                    PackageQID,
                                    ExtensionQID,
                                    ValueQID,
                                    BatchQID,
                                    BatchSID,
                                    RepQID,
                                    GranteeQID,
                                    ImpactWarehouseQID,
                                    ImpactQID,
                                    SourceSID,
                                    KeeperQID,
                                    ConfirmKeeperQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            #region TableLocalizations
            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Transaction_Products]", WarehouseQID, TransactionQID, null, SID, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (SID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Products_Sp_Qry_Groups(string[] Credential, string[] Data)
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

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[5].Length != 0)
                RootQID = new Guid(Data[5]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt16(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[21].Length != 0)
                Top = Data[21];

            System.String Where = null;
            if (Data[22].Length != 0)
                Where = Data[22];


            System.String Keyword = null;
            if (Data[23].Length != 0)
                Keyword = Data[23];


            System.String Order = null;
            if (Data[24].Length != 0)
                Order = Data[24];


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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);

            System.Data.DataTable dtProduct_Groups;
            #region Transaction_Products
            try
            {

                #region iWrm_Transaction_Products_Sp_Qry_Groups 
                dtProduct_Groups = new System.Data.DataTable();
                dtProduct_Groups = transaction_Products.iWrm_Transaction_Products_Sp_Qry_Group(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    TransactionQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    KitQID,
                                                    RootQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    SourceSID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in dtProduct_Groups.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in dtProduct_Groups.Columns)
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
                    else if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand") || dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate"))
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
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Products_Fn_Count  
                TotalRecordsNo = transaction_Products.iWrm_Transaction_Products_Fn_Count(null, null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID,
                                    SID,
                                    BarCode,
                                    ProductQID,
                                    KitQID,
                                    RootQID,
                                    CopySID,
                                    UomQID,
                                    PackageQID,
                                    ExtensionQID,
                                    ValueQID,
                                    BatchQID,
                                    BatchSID,
                                    RepQID,
                                    GranteeQID,
                                    ImpactWarehouseQID,
                                    ImpactQID,
                                    SourceSID,
                                    KeeperQID,
                                    ConfirmKeeperQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            #region TableLocalizations
            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Transaction_Products]", WarehouseQID, TransactionQID, null, SID, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (SID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Products_Sp_Qry_View(string[] Credential, string[] Data)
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

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[5].Length != 0)
                RootQID = new Guid(Data[5]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt16(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[21].Length != 0)
                Top = Data[21];

            System.String Where = null;
            if (Data[22].Length != 0)
                Where = Data[22];


            System.String Keyword = null;
            if (Data[23].Length != 0)
                Keyword = Data[23];


            System.String Order = null;
            if (Data[24].Length != 0)
                Order = Data[24];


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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            #region Transaction_Products
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    TransactionQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    KitQID,
                                                    RootQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    SourceSID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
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
                    else if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand") || dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate"))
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
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Products_Fn_Count  
                TotalRecordsNo = transaction_Products.iWrm_Transaction_Products_Fn_Count(null, null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID,
                                    SID,
                                    BarCode,
                                    ProductQID,
                                    KitQID,
                                    RootQID,
                                    CopySID,
                                    UomQID,
                                    PackageQID,
                                    ExtensionQID,
                                    ValueQID,
                                    BatchQID,
                                    BatchSID,
                                    RepQID,
                                    GranteeQID,
                                    ImpactWarehouseQID,
                                    ImpactQID,
                                    SourceSID,
                                    KeeperQID,
                                    ConfirmKeeperQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            //result += ",\"RecordsNo\":";
            //result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_ItemCard_Qry(string[] Credential, string[] Data)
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

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[5].Length != 0)
                RootQID = new Guid(Data[5]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt16(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[21].Length != 0)
                Top = Data[21];

            System.String Where = null;
            if (Data[22].Length != 0)
                Where = Data[22];


            System.String Keyword = null;
            if (Data[23].Length != 0)
                Keyword = Data[23];


            System.String Order = null;
            if (Data[24].Length != 0)
                Order = Data[24];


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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            #region Transaction_Products
            try
            {

                #region iWrm_Transaction_Products_Sp_Qry  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    TransactionQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    KitQID,
                                                    RootQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    SourceSID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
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
                    else if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand") || dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate"))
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
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Products_Fn_Count  
                TotalRecordsNo = transaction_Products.iWrm_Transaction_Products_Fn_Count(null, null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID,
                                    SID,
                                    BarCode,
                                    ProductQID,
                                    KitQID,
                                    RootQID,
                                    CopySID,
                                    UomQID,
                                    PackageQID,
                                    ExtensionQID,
                                    ValueQID,
                                    BatchQID,
                                    BatchSID,
                                    RepQID,
                                    GranteeQID,
                                    ImpactWarehouseQID,
                                    ImpactQID,
                                    SourceSID,
                                    KeeperQID,
                                    ConfirmKeeperQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            //result += ",\"RecordsNo\":";
            //result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Product_Card_Qry(string[] Credential, string[] Data)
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

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[5].Length != 0)
                RootQID = new Guid(Data[5]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt16(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[21].Length != 0)
                Top = Data[21];

            System.String Where = null;
            if (Data[22].Length != 0)
                Where = Data[22];


            System.String Keyword = null;
            if (Data[23].Length != 0)
                Keyword = Data[23];


            System.String Order = null;
            if (Data[24].Length != 0)
                Order = Data[24];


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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            #region Transaction_Products
            try
            {

                #region iWrm_Transaction_Products_Sp_Qry  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    TransactionQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    KitQID,
                                                    RootQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    SourceSID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
                {
                    if (!AcceptProductCard(dc.ColumnName))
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
                    else if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand") || dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate"))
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
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Products_Fn_Count  
                TotalRecordsNo = transaction_Products.iWrm_Transaction_Products_Fn_Count(null, null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID,
                                    SID,
                                    BarCode,
                                    ProductQID,
                                    KitQID,
                                    RootQID,
                                    CopySID,
                                    UomQID,
                                    PackageQID,
                                    ExtensionQID,
                                    ValueQID,
                                    BatchQID,
                                    BatchSID,
                                    RepQID,
                                    GranteeQID,
                                    ImpactWarehouseQID,
                                    ImpactQID,
                                    SourceSID,
                                    KeeperQID,
                                    ConfirmKeeperQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            //result += ",\"RecordsNo\":";
            //result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_ItemCard_Qry_Closed(string[] Credential, string[] Data)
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

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[6].Length != 0)
                RootQID = new Guid(Data[6]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt16(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[21].Length != 0)
                Top = Data[21];

            System.String Where = null;
            if (Data[22].Length != 0)
                Where = Data[22];


            System.String Keyword = null;
            if (Data[23].Length != 0)
                Keyword = Data[23];


            System.String Order = null;
            if (Data[24].Length != 0)
                Order = Data[24];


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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            #region Transaction_Products
            try
            {

                #region iWrm_Transaction_Products_Sp_Qry_Closed  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Closed(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    TransactionQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    KitQID,
                                                    RootQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    SourceSID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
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
                    else if (dc.ColumnName.Contains("Balance") ||
                        dc.ColumnName.Contains("Quantity") || 
                        dc.ColumnName.Contains("OnHand") ||
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate"))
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
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Products_Fn_Count  
                TotalRecordsNo = transaction_Products.iWrm_Transaction_Products_Fn_Count(null, null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID,
                                    SID,
                                    BarCode,
                                    ProductQID,
                                    KitQID,
                                    RootQID,
                                    CopySID,
                                    UomQID,
                                    PackageQID,
                                    ExtensionQID,
                                    ValueQID,
                                    BatchQID,
                                    BatchSID,
                                    RepQID,
                                    GranteeQID,
                                    ImpactWarehouseQID,
                                    ImpactQID,
                                    SourceSID,
                                    KeeperQID,
                                    ConfirmKeeperQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            //result += ",\"RecordsNo\":";
            //result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Product_Card_Qry_Closed(string[] Credential, string[] Data)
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

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String BarCode = null;
            if (Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[6].Length != 0)
                RootQID = new Guid(Data[6]);

            System.Int32? CopySID = null;
            if (Data[7].Length != 0)
                CopySID = Convert.ToInt16(Data[7]);

            System.Guid? UomQID = null;
            if (Data[8].Length != 0)
                UomQID = new Guid(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Guid? ExtensionQID = null;
            if (Data[10].Length != 0)
                ExtensionQID = new Guid(Data[10]);

            System.Guid? ValueQID = null;
            if (Data[11].Length != 0)
                ValueQID = new Guid(Data[11]);

            System.Guid? BatchQID = null;
            if (Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13].Length != 0)
                BatchSID = Convert.ToInt16(Data[13]);

            System.Guid? RepQID = null;
            if (Data[14].Length != 0)
                RepQID = new Guid(Data[14]);

            System.Guid? GranteeQID = null;
            if (Data[15].Length != 0)
                GranteeQID = new Guid(Data[15]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[16].Length != 0)
                ImpactWarehouseQID = new Guid(Data[16]);

            System.Guid? ImpactQID = null;
            if (Data[17].Length != 0)
                ImpactQID = new Guid(Data[17]);

            System.Int32? SourceSID = null;
            if (Data[18].Length != 0)
                SourceSID = Convert.ToInt32(Data[18]);

            System.Guid? KeeperQID = null;
            if (Data[19].Length != 0)
                KeeperQID = new Guid(Data[19]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[20].Length != 0)
                ConfirmKeeperQID = new Guid(Data[20]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[21].Length != 0)
                Top = Data[21];

            System.String Where = null;
            if (Data[22].Length != 0)
                Where = Data[22];


            System.String Keyword = null;
            if (Data[23].Length != 0)
                Keyword = Data[23];


            System.String Order = null;
            if (Data[24].Length != 0)
                Order = Data[24];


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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            #region Transaction_Products
            try
            {

                #region iWrm_Transaction_Products_Sp_Qry_Closed  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Closed(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    TransactionQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    KitQID,
                                                    RootQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    SourceSID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
                {
                    if (!AcceptProductCard(dc.ColumnName))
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
                    else if (dc.ColumnName.Contains("Balance") ||
                        dc.ColumnName.Contains("Quantity") ||
                        dc.ColumnName.Contains("OnHand") ||
                        dc.ColumnName.Contains("Value"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    } 
                    else if (dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValueN2(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate"))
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
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Products_Fn_Count  
                TotalRecordsNo = transaction_Products.iWrm_Transaction_Products_Fn_Count(null, null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                transaction_Products.iWrm_Transaction_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID,
                                    SID,
                                    BarCode,
                                    ProductQID,
                                    KitQID,
                                    RootQID,
                                    CopySID,
                                    UomQID,
                                    PackageQID,
                                    ExtensionQID,
                                    ValueQID,
                                    BatchQID,
                                    BatchSID,
                                    RepQID,
                                    GranteeQID,
                                    ImpactWarehouseQID,
                                    ImpactQID,
                                    SourceSID,
                                    KeeperQID,
                                    ConfirmKeeperQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            //result += ",\"RecordsNo\":";
            //result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Products_Sp_Ins(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String BarCode = null;
            if (Data[3] != null && Data[3].Length != 0)
                BarCode = Data[3];

            System.Guid? ProductQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? KitQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                KitQID = new Guid(Data[5]);

            System.Guid? RootQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                RootQID = new Guid(Data[6]);

            System.Byte? Decimal = null;
            if (Data[7] != null && Data[7].Length != 0)
                Decimal = Convert.ToByte(Data[7]);

            System.Int32? CopySID = null;
            if (Data[8] != null && Data[8].Length != 0)
                CopySID = Convert.ToInt32(Data[8]);

            System.String OriginNumber = null;
            if (Data[9] != null && Data[9].Length != 0)
                OriginNumber = Data[9];

            System.Guid? UomQID = null;
            if (Data[10] != null && Data[10].Length != 0)
                UomQID = new Guid(Data[10]);

            System.Decimal? UomQuantity = null;
            if (Data[11] != null && Data[11].Length != 0)
                UomQuantity = Convert.ToDecimal(Data[11]);

            System.Guid? PackageQID = null;
            if (Data[12] != null && Data[12].Length != 0)
                PackageQID = new Guid(Data[12]);

            System.Decimal? PackageQuantity = null;
            if (Data[13] != null && Data[13].Length != 0)
                PackageQuantity = Convert.ToDecimal(Data[12]);

            System.Guid? ExtensionQID = null;
            if (Data[14] != null && Data[14].Length != 0)
                ExtensionQID = new Guid(Data[14]);

            System.Guid? ValueQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                ValueQID = new Guid(Data[15]);

            System.String ValueSeries = null;
            if (Data[16] != null && Data[16].Length != 0)
                ValueSeries = Data[16];

            System.Guid? BatchQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                BatchQID = new Guid(Data[17]);

            System.Int32? BatchSID = null;
            if (Data[18] != null && Data[18].Length != 0)
                BatchSID = Convert.ToInt32(Data[18]);

            System.DateTime? ExpiredDate = null;
            if (Data[19] != null && Data[19].Length != 0)
                ExpiredDate = Convert.ToDateTime(Data[19]);

            System.Decimal? Quantity = null;
            if (Data[20] != null && Data[20].Length != 0)
                Quantity = Convert.ToDecimal(Data[20]);

            System.Decimal? UnitCost = null;
            if (Data[21] != null && Data[21].Length != 0)
                UnitCost = Convert.ToDecimal(Data[21]);

            System.Decimal? Value1 = null;
            if (Data[22] != null && Data[22].Length != 0)
                Value1 = Convert.ToDecimal(Data[22]);

            System.Decimal? Value2 = null;
            if (Data[23] != null && Data[23].Length != 0)
                Value2 = Convert.ToDecimal(Data[23]);

            System.Decimal? Value3 = null;
            if (Data[24] != null && Data[24].Length != 0)
                Value3 = Convert.ToDecimal(Data[24]);

            System.Decimal? ExtraCost = null;
            if (Data[25] != null && Data[25].Length != 0)
                ExtraCost = Convert.ToDecimal(Data[25]);

            System.DateTime? trDateTime = null;
            if (Data[26] != null && Data[26].Length != 0)
                trDateTime = Convert.ToDateTime(Data[26]);

            System.DateTime? AllocatedEndDateTime = null;
            if (Data[27] != null && Data[27].Length != 0)
                AllocatedEndDateTime = Convert.ToDateTime(Data[27]);

            System.Guid? RepQID = null;
            if (Data[28] != null && Data[28].Length != 0)
                RepQID = new Guid(Data[28]);

            System.Guid? GranteeQID = null;
            if (Data[29] != null && Data[29].Length != 0)
                GranteeQID = new Guid(Data[29]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[30] != null && Data[30].Length != 0)
                ImpactWarehouseQID = new Guid(Data[30]);

            System.Guid? ImpactQID = null;
            if (Data[31] != null && Data[31].Length != 0)
                ImpactQID = new Guid(Data[31]);

            System.String Impact = null;
            if (Data[32] != null && Data[32].Length != 0)
                Impact = Data[32];

            System.Decimal? LocalImpactQuantity = null;
            if (Data[33] != null && Data[33].Length != 0)
                LocalImpactQuantity = Convert.ToDecimal(Data[33]);

            System.Decimal? ImpactQuantity = null;
            if (Data[34] != null && Data[34].Length != 0)
                ImpactQuantity = Convert.ToDecimal(Data[34]);

            System.Decimal? LocalOnHand = null;
            if (Data[35] != null && Data[35].Length != 0)
                LocalOnHand = Convert.ToDecimal(Data[35]);

            System.Decimal? LocalAllocatedQuantity = null;
            if (Data[36] != null && Data[36].Length != 0)
                LocalAllocatedQuantity = Convert.ToDecimal(Data[36]);

            System.Decimal? LocalFreeQuantity = null;
            if (Data[37] != null && Data[37].Length != 0)
                LocalFreeQuantity = Convert.ToDecimal(Data[37]);

            System.Decimal? OnHand = null;
            if (Data[38] != null && Data[38].Length != 0)
                OnHand = Convert.ToDecimal(Data[38]);

            System.Decimal? AllocatedQuantity = null;
            if (Data[39] != null && Data[39].Length != 0)
                AllocatedQuantity = Convert.ToDecimal(Data[39]);

            System.Decimal? FreeQuantity = null;
            if (Data[40] != null && Data[40].Length != 0)
                FreeQuantity = Convert.ToDecimal(Data[40]);

            System.Int32? SourceSID = null;
            if (Data[41] != null && Data[41].Length != 0)
                SourceSID = Convert.ToInt32(Data[41]);

            System.Guid? KeeperQID = null;
            if (Data[42] != null && Data[42].Length != 0)
                KeeperQID = new Guid(Data[42]);

            System.Boolean? IsConfirmed = null;
            if (Data[43] != null && Data[43].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[43]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[44] != null && Data[44].Length != 0)
                ConfirmKeeperQID = new Guid(Data[44]);

            System.Boolean? IsDeleted = null;
            if (Data[45] != null && Data[45].Length != 0)
                IsDeleted = Convert.ToBoolean(Data[45]);

            System.Boolean? IsClosed = null;
            if (Data[46] != null && Data[46].Length != 0)
                IsClosed = Convert.ToBoolean(Data[46]);

            System.String Notes = null;
            if (Data[47] != null && Data[47].Length != 0)
                Notes = Data[47];

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;


            System.String iEntrySystem = "DMS-iWrm-Transaction-Products";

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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            try
            {
                #region iWrm_Transaction_Products_Sp_Ins
                transaction_Products.iWrm_Transaction_Products_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   TransactionQID,
                   ref SID,
                   BarCode,
                   ProductQID,
                   KitQID,
                   RootQID,
                   Decimal,
                   CopySID,
                   OriginNumber,
                   UomQID,
                   UomQuantity,
                   PackageQID,
                   PackageQuantity,
                   ExtensionQID,
                   ValueQID,
                   ValueSeries,
                   BatchQID,
                   BatchSID,
                   ExpiredDate,
                   Quantity,
                   UnitCost,
                   Value1,
                   Value2,
                   Value3,
                   ExtraCost,
                   trDateTime,
                   AllocatedEndDateTime,
                   RepQID,
                   GranteeQID,
                   ImpactWarehouseQID,
                   ImpactQID,
                   Impact,
                   LocalImpactQuantity,
                   ImpactQuantity,
                   LocalOnHand,
                   LocalAllocatedQuantity,
                   LocalFreeQuantity,
                   OnHand,
                   AllocatedQuantity,
                   FreeQuantity,
                   SourceSID,
                   KeeperQID,
                   IsConfirmed,
                   ConfirmKeeperQID,
                   IsDeleted,
                   IsClosed,
                   Notes,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + transaction_Products.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransactionProducts(WarehouseQID, TransactionQID, SID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Product_Life_Path(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? ProductQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                ProductQID = new Guid(Data[1]);

            System.Guid? ValueQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ValueQID = new Guid(Data[2]);

            System.Guid? BatchQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                BatchQID = new Guid(Data[3]);

            System.Int32? BatchSID = null;
            if (Data[4] != null && Data[4].Length != 0)
                BatchSID = Convert.ToInt32(Data[4]);

            System.Boolean? IsConfirmed = null;
            if (Data[5] != null && Data[5].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[5]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;


            System.String iEntrySystem = "DMS-iWrm-Transaction-Products";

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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);
            System.Data.DataTable dtProduct;

            #region Life_Path
            try
            {
                #region iWrm_Product_Life_Path
                dtProduct = new System.Data.DataTable();
                dtProduct = transaction_Products.iWrm_Product_Life_Path(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   ProductQID,
                   ValueQID,
                   BatchQID,
                   BatchSID,
                   IsConfirmed,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + dtProduct.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dtProduct.Rows)
            {
                row = new Dictionary<string, string>();

                byte Dec = 0;
                foreach (System.Data.DataColumn dc in dtProduct.Columns)
                {
                    if (!AcceptLifePath(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    if (dc.ColumnName.Contains("QID"))
                    {
                        datastring = data.ToString();
                    }
                    else if (
                        dc.ColumnName.Contains("Balance") || 
                        dc.ColumnName.Contains("Quantity") ||
                        dc.ColumnName.Contains("OnHand") || 
                        dc.ColumnName.Contains("Value") || 
                        dc.ColumnName.Contains("Cost")
                        )
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("Date"))
                    {
                        if(dc.ColumnName == "DateTime")
                        {
                            datastring = System.Convert.ToDateTime(data).ToString("yy-MM-dd hh:mm");
                        }
                        else if (dc.ColumnName == "BatchExpiredDate")
                        {
                            datastring = data.ToString();
                            if (datastring != "")
                                datastring = DateTime.Parse(data.ToString()).ToString("yy-MM-dd");
                           


                        }
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Recall_Systems(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? ProductQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                ProductQID = new Guid(Data[1]);

            System.Guid? ValueQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ValueQID = new Guid(Data[2]);

            System.Guid? BatchQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                BatchQID = new Guid(Data[3]);

            System.Int32? BatchSID = null;
            if (Data[4] != null && Data[4].Length != 0)
                BatchSID = Convert.ToInt32(Data[4]);

            System.Boolean? IsConfirmed = null;
            if (Data[5] != null && Data[5].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[5]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;


            System.String iEntrySystem = "DMS-iWrm-Transaction-Products";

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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);
            System.Data.DataTable dtProduct;

            #region Life_Path
            try
            {
                #region iWrm_Recall_Systems
                dtProduct = new System.Data.DataTable();
                dtProduct = transaction_Products.iWrm_Recall_Systems(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   ProductQID,
                   ValueQID,
                   BatchQID,
                   BatchSID,
                   IsConfirmed,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + dtProduct.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dtProduct.Rows)
            {
                row = new Dictionary<string, string>();

                byte Dec = 0;
                foreach (System.Data.DataColumn dc in dtProduct.Columns)
                {
                    if (!AcceptLifePath(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";


                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    if (dc.ColumnName.Contains("QID"))
                    {
                        datastring = data.ToString();
                    }
                    else if (
                        dc.ColumnName.Contains("Balance") ||
                        dc.ColumnName.Contains("Quantity") ||
                        dc.ColumnName.Contains("OnHand") ||
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("Cost")
                        )
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("Date"))
                    {
                        if (dc.ColumnName == "DateTime")
                        {
                            datastring = System.Convert.ToDateTime(data).ToString("yy-MM-dd hh:mm");
                        }
                        else if (dc.ColumnName == "BatchExpiredDate")
                        {
                            datastring = data.ToString();
                            if (datastring != "")
                                datastring = DateTime.Parse(data.ToString()).ToString("yy-MM-dd");



                        }
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Recall_Systems_Closed(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? ProductQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                ProductQID = new Guid(Data[1]);

            System.Guid? ValueQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ValueQID = new Guid(Data[2]);

            System.Guid? BatchQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                BatchQID = new Guid(Data[3]);

            System.Int32? BatchSID = null;
            if (Data[4] != null && Data[4].Length != 0)
                BatchSID = Convert.ToInt32(Data[4]);

            System.Boolean? IsConfirmed = null;
            if (Data[5] != null && Data[5].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[5]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;


            System.String iEntrySystem = "DMS-iWrm-Transaction-Products";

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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);
            System.Data.DataTable dtProduct;

            #region Life_Path
            try
            {
                #region iWrm_Recall_Systems
                dtProduct = new System.Data.DataTable();
                dtProduct = transaction_Products.iWrm_Recall_Systems_Closed(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   ProductQID,
                   ValueQID,
                   BatchQID,
                   BatchSID,
                   IsConfirmed,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + dtProduct.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dtProduct.Rows)
            {
                row = new Dictionary<string, string>();

                byte Dec = 0;
                foreach (System.Data.DataColumn dc in dtProduct.Columns)
                {
                    if (!AcceptLifePath(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";


                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    if (dc.ColumnName.Contains("QID"))
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("Balance") ||
                        dc.ColumnName.Contains("Quantity") ||
                        dc.ColumnName.Contains("OnHand") ||
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("Date"))
                    {
                        if (dc.ColumnName == "DateTime")
                        {
                            datastring = System.Convert.ToDateTime(data).ToString("yy-MM-dd hh:mm");
                        }
                        else if (dc.ColumnName == "BatchExpiredDate")
                        {
                            datastring = System.Convert.ToDateTime(data).ToString("yy-MM-dd");
                        }
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }



        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Product_Life_Path_Closed(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? ProductQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                ProductQID = new Guid(Data[1]);

            System.Guid? ValueQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ValueQID = new Guid(Data[2]);

            System.Guid? BatchQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                BatchQID = new Guid(Data[3]);

            System.Int32? BatchSID = null;
            if (Data[4] != null && Data[4].Length != 0)
                BatchSID = Convert.ToInt32(Data[4]);

            System.Boolean? IsConfirmed = null;
            if (Data[5] != null && Data[5].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[5]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;


            System.String iEntrySystem = "DMS-iWrm-Transaction-Products";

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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);
            System.Data.DataTable dtProduct;

            #region Life_Path
            try
            {
                #region iWrm_Product_Life_Path
                dtProduct = new System.Data.DataTable();
                dtProduct = transaction_Products.iWrm_Product_Life_Path_Cloesed(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   ProductQID,
                   ValueQID,
                   BatchQID,
                   BatchSID,
                   IsConfirmed,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + dtProduct.Rows.Count.ToString();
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


            foreach (System.Data.DataRow dr in dtProduct.Rows)
            {
                row = new Dictionary<string, string>();

                byte Dec = 0;
                foreach (System.Data.DataColumn dc in dtProduct.Columns)
                {
                    if (!AcceptLifePath(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";


                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    if (dc.ColumnName.Contains("QID"))
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("Balance") ||
                        dc.ColumnName.Contains("Quantity") ||
                        dc.ColumnName.Contains("OnHand") ||
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("Date"))
                    {
                        if (dc.ColumnName == "DateTime")
                        {
                            datastring = System.Convert.ToDateTime(data).ToString("yy-MM-dd hh:mm");
                        }
                        else if (dc.ColumnName == "BatchExpiredDate")
                        {
                            datastring = System.Convert.ToDateTime(data).ToString("yy-MM-dd");
                        }
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Products_Sp_Upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? WarehouseQIDOld = null;
            if (Data[1].Length != 0)
                WarehouseQIDOld = new Guid(Data[1]);

            System.Guid? TransactionQID = null;
            if (Data[2].Length != 0)
                TransactionQID = new Guid(Data[2]);

            System.Guid? TransactionQIDOld = null;
            if (Data[3].Length != 0)
                TransactionQIDOld = new Guid(Data[3]);

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt32(Data[4]);

            System.Int32? SIDOld = null;
            if (Data[5].Length != 0)
                SIDOld = Convert.ToInt32(Data[5]);

            System.String BarCode = null;
            if (Data[6] != null && Data[6].Length != 0)
                BarCode = Data[6];

            System.Guid? ProductQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                ProductQID = new Guid(Data[7]);

            System.Guid? KitQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                KitQID = new Guid(Data[8]);

            System.Guid? RootQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                RootQID = new Guid(Data[9]);

            System.Byte? Decimal = null;
            if (Data[10] != null && Data[10].Length != 0)
                Decimal = Convert.ToByte(Data[10]);

            System.Int32? CopySID = null;
            if (Data[11] != null && Data[11].Length != 0)
                CopySID = Convert.ToInt32(Data[11]);

            System.String OriginNumber = null;
            if (Data[12] != null && Data[12].Length != 0)
                OriginNumber = Data[12];

            System.Guid? UomQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                UomQID = new Guid(Data[13]);

            System.Decimal? UomQuantity = null;
            if (Data[14] != null && Data[14].Length != 0)
                UomQuantity = Convert.ToDecimal(Data[14]);

            System.Guid? PackageQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                PackageQID = new Guid(Data[15]);

            System.Decimal? PackageQuantity = null;
            if (Data[16] != null && Data[16].Length != 0)
                PackageQuantity = Convert.ToDecimal(Data[16]);

            System.Guid? ExtensionQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                ExtensionQID = new Guid(Data[17]);

            System.Guid? ValueQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                ValueQID = new Guid(Data[18]);

            System.String ValueSeries = null;
            if (Data[19] != null && Data[19].Length != 0)
                ValueSeries = Data[19];

            System.Guid? BatchQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                BatchQID = new Guid(Data[20]);

            System.Int32? BatchSID = null;
            if (Data[21] != null && Data[21].Length != 0)
                BatchSID = Convert.ToInt32(Data[21]);

            System.DateTime? ExpiredDate = null;
            if (Data[22] != null && Data[22].Length != 0)
                ExpiredDate = Convert.ToDateTime(Data[22]);

            System.Decimal? Quantity = null;
            if (Data[23] != null && Data[23].Length != 0)
                Quantity = Convert.ToDecimal(Data[23]);

            System.Decimal? UnitCost = null;
            if (Data[24] != null && Data[24].Length != 0)
                UnitCost = Convert.ToDecimal(Data[24]);

            System.Decimal? Value1 = null;
            if (Data[25] != null && Data[25].Length != 0)
                Value1 = Convert.ToDecimal(Data[25]);

            System.Decimal? Value2 = null;
            if (Data[26] != null && Data[26].Length != 0)
                Value2 = Convert.ToDecimal(Data[26]);

            System.Decimal? Value3 = null;
            if (Data[27] != null && Data[27].Length != 0)
                Value3 = Convert.ToDecimal(Data[27]);

            System.Decimal? ExtraCost = null;
            if (Data[28] != null && Data[28].Length != 0)
                ExtraCost = Convert.ToDecimal(Data[28]);

            System.DateTime? trDateTime = null;
            if (Data[29] != null && Data[29].Length != 0)
                trDateTime = Convert.ToDateTime(Data[29]);

            System.DateTime? AllocatedEndDateTime = null;
            if (Data[30] != null && Data[30].Length != 0)
                AllocatedEndDateTime = Convert.ToDateTime(Data[30]);

            System.Guid? RepQID = null;
            if (Data[31] != null && Data[31].Length != 0)
                RepQID = new Guid(Data[31]);

            System.Guid? GranteeQID = null;
            if (Data[32] != null && Data[32].Length != 0)
                GranteeQID = new Guid(Data[32]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[33] != null && Data[33].Length != 0)
                ImpactWarehouseQID = new Guid(Data[33]);

            System.Guid? ImpactQID = null;
            if (Data[34] != null && Data[34].Length != 0)
                ImpactQID = new Guid(Data[34]);

            System.String Impact = null;
            if (Data[35] != null && Data[35].Length != 0)
                Impact = Data[35];

            System.Decimal? LocalImpactQuantity = null;
            if (Data[36] != null && Data[36].Length != 0)
                LocalImpactQuantity = Convert.ToDecimal(Data[36]);

            System.Decimal? ImpactQuantity = null;
            if (Data[37] != null && Data[37].Length != 0)
                ImpactQuantity = Convert.ToDecimal(Data[37]);

            System.Decimal? LocalOnHand = null;
            if (Data[38] != null && Data[38].Length != 0)
                LocalOnHand = Convert.ToDecimal(Data[38]);

            System.Decimal? LocalAllocatedQuantity = null;
            if (Data[39] != null && Data[39].Length != 0)
                LocalAllocatedQuantity = Convert.ToDecimal(Data[39]);

            System.Decimal? LocalFreeQuantity = null;
            if (Data[40] != null && Data[40].Length != 0)
                LocalFreeQuantity = Convert.ToDecimal(Data[40]);

            System.Decimal? OnHand = null;
            if (Data[41] != null && Data[41].Length != 0)
                OnHand = Convert.ToDecimal(Data[41]);

            System.Decimal? AllocatedQuantity = null;
            if (Data[42] != null && Data[42].Length != 0)
                AllocatedQuantity = Convert.ToDecimal(Data[42]);

            System.Decimal? FreeQuantity = null;
            if (Data[43] != null && Data[43].Length != 0)
                FreeQuantity = Convert.ToDecimal(Data[43]);

            System.Int32? SourceSID = null;
            if (Data[44] != null && Data[44].Length != 0)
                SourceSID = Convert.ToInt32(Data[44]);

            System.Guid? KeeperQID = null;
            if (Data[45] != null && Data[45].Length != 0)
                KeeperQID = new Guid(Data[45]);

            System.Boolean? IsConfirmed = null;
            if (Data[46] != null && Data[46].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[46]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[47] != null && Data[47].Length != 0)
                ConfirmKeeperQID = new Guid(Data[47]);

            System.Boolean? IsDeleted = null;
            if (Data[48] != null && Data[48].Length != 0)
                IsDeleted = Convert.ToBoolean(Data[48]);

            System.Boolean? IsClosed = null;
            if (Data[49] != null && Data[49].Length != 0)
                IsClosed = Convert.ToBoolean(Data[49]);

            System.String Notes = null;
            if (Data[50] != null && Data[50].Length != 0)
                Notes = Data[50];

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iWrm-Transaction-Products";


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

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            try
            {
                #region iWrm_Transaction_Products_Sp_Upd
                transaction_Products.iWrm_Transaction_Products_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   WarehouseQIDOld,
                   TransactionQID,
                   TransactionQIDOld,
                   SID,
                   SIDOld,
                   BarCode,
                   ProductQID,
                   KitQID,
                   RootQID,
                   Decimal,
                   CopySID,
                   OriginNumber,
                   UomQID,
                   UomQuantity,
                   PackageQID,
                   PackageQuantity,
                   ExtensionQID,
                   ValueQID,
                   ValueSeries,
                   BatchQID,
                   BatchSID,
                   ExpiredDate,
                   Quantity,
                   UnitCost,
                   Value1,
                   Value2,
                   Value3,
                   ExtraCost,
                   trDateTime,
                   AllocatedEndDateTime,
                   RepQID,
                   GranteeQID,
                   ImpactWarehouseQID,
                   ImpactQID,
                   Impact,
                   LocalImpactQuantity,
                   ImpactQuantity,
                   LocalOnHand,
                   LocalAllocatedQuantity,
                   LocalFreeQuantity,
                   OnHand,
                   AllocatedQuantity,
                   FreeQuantity,
                   SourceSID,
                   KeeperQID,
                   IsConfirmed,
                   ConfirmKeeperQID,
                   IsDeleted,
                   IsClosed,
                   Notes,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + transaction_Products.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransactionProducts(WarehouseQID, TransactionQID, SID);
            result += "\n}";

            return result;
        }



        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Products_Sp_Upd_UnitCost(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.Int32 iAffectedRowsNo = 0;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? WarehouseQIDOld = null;
            if (Data[1].Length != 0)
                WarehouseQIDOld = new Guid(Data[1]);

            System.Guid? TransactionQID = null;
            if (Data[2].Length != 0)
                TransactionQID = new Guid(Data[2]);

            System.Guid? TransactionQIDOld = null;
            if (Data[3].Length != 0)
                TransactionQIDOld = new Guid(Data[3]);

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt32(Data[4]);

            System.Int32? SIDOld = null;
            if (Data[5].Length != 0)
                SIDOld = Convert.ToInt32(Data[5]);
            System.Decimal? UnitCost = null;
            if (Data[6] != null && Data[6].Length != 0)
                UnitCost = Convert.ToDecimal(Data[6]);


            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iWrm-Transaction-Products";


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

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            try
            {
                #region iWrm_Transaction_Products_Sp_Upd_UnitCost
                transaction_Products.iWrm_Transaction_Products_Sp_Upd_UnitCost(
                  ref iAffectedRowsNo,
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   WarehouseQIDOld,
                   TransactionQID,
                   TransactionQIDOld,
                   SID,
                   SIDOld,
                   UnitCost,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransactionProducts(WarehouseQID, TransactionQID, SID);
            result += "\n}";

            return result;
        }




        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Product_Local_Quantity_SP_Calculate(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? ProductQID = null;
            if (Data[1].Length != 0)
                ProductQID = new Guid(Data[1]);

            System.Guid? ValueQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ValueQID = new Guid(Data[2]);

            System.Guid? BatchQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                BatchQID = new Guid(Data[3]);

            System.Int32? BatchSID = null;
            if (Data[4] != null && Data[4].Length != 0)
                BatchSID = Convert.ToInt32(Data[4]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;


            System.String iEntrySystem = "DMS-iWrm-Transaction-Products";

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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            try
            {
                #region iWrm_Product_Local_Quantity_SP_Calculate
                transaction_Products.iWrm_Product_Local_Quantity_SP_Calculate(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   ProductQID,
                   ValueQID,
                   BatchQID,
                   BatchSID,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + transaction_Products.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";
            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Products_Sp_Del(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[3].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[3]);

            System.Int32? iReference = null;
            if (Data[4].Length != 0)
                iReference = Convert.ToInt32(Data[4]);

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

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);


            try
            {
                transaction_Products.iWrm_Transaction_Products_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 WarehouseQID,
                                 TransactionQID,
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

            //iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iWrm].[Transaction_Products]", WarehouseQID, TransactionQID, null, SID, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        string GetTransactionProducts(System.Guid? WarehouseQID, System.Guid? TransactionQID, System.Int32? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.String BarCode = null;
            System.Guid? ProductQID = null;
            System.Guid? KitQID = null;
            System.Guid? RootQID = null;
            System.Int32? CopySID = null;
            System.Guid? UomQID = null;
            System.Guid? PackageQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
            System.Guid? BatchQID = null;
            System.Int32? BatchSID = null;
            System.Guid? RepQID = null;
            System.Guid? GranteeQID = null;
            System.Guid? ImpactWarehouseQID = null;
            System.Guid? ImpactQID = null;
            System.Int32? SourceSID = null;
            System.Guid? KeeperQID = null;
            System.Guid? ConfirmKeeperQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = "IsDeleted = 0";
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Transaction_Products transaction_Products = new iCore.Wrm.iWrm_Transaction_Products(Hallmark);

            #region GetTransactions
            transaction_Products.iWrm_Transaction_Products_Sp_Qry(
                                                    ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    TransactionQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    KitQID,
                                                    RootQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    SourceSID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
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
                    else if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand") || dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate") || dc.ColumnName.Contains("ExpiredDate"))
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
            result += Js.Serialize(rows);
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "WarehouseQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "SID": result = true; break;
                case "BarCode": result = true; break;
                case "ProductQID": result = true; break;
                case "KitQID": result = true; break;
                case "RootQID": result = true; break;
                case "Decimal": result = true; break;
                case "CopySID": result = true; break;
                case "OriginNumber": result = true; break;
                case "UomQID": result = true; break;
                case "UomQuantity": result = true; break;
                case "PackageQID": result = true; break;
                case "PackageQuantity": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "ValueSeries": result = true; break;
                case "BatchQID": result = true; break;
                case "BatchSID": result = true; break;
                case "ExpiredDate": result = true; break;
                case "Quantity": result = true; break;
                case "UnitCost": result = true; break;
                case "Value1": result = true; break;
                case "Value2": result = true; break;
                case "Value3": result = true; break;
                case "TotalQuantity": result = true; break;
                case "TotalCost": result = true; break;
                case "ExtraCost": result = true; break;
                case "DateTime": result = true; break;
                case "AllocatedEndDateTime": result = true; break;
                case "RepQID": result = true; break;
                case "GranteeQID": result = true; break;
                case "ImpactWarehouseQID": result = true; break;
                case "ImpactQID": result = true; break;
                case "Impact": result = true; break;
                case "LocalImpactQuantity": result = true; break;
                case "ImpactQuantity": result = true; break;
                case "LocalOnHand": result = true; break;
                case "LocalAllocatedQuantity": result = true; break;
                case "LocalFreeQuantity": result = true; break;
                case "OnHand": result = true; break;
                case "AllocatedQuantity": result = true; break;
                case "FreeQuantity": result = true; break;
                case "SourceSID": result = true; break;
                case "KeeperQID": result = true; break;
                case "IsConfirmed": result = true; break;
                case "ConfirmKeeperQID": result = true; break;
                case "IsDeleted": result = true; break;
                case "IsClosed": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangBarCode": result = true; break;
                case "iLangOriginNumber": result = true; break;
                case "iLangValueSeries": result = true; break;
                case "iLangImpact": result = true; break;
                case "iLangNotes": result = true; break;
                case "TransactionQID_iUID": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "iLangPackageQID_Name": result = true; break;
                case "CopySID_OriginNumber": result = true; break;
                case "iLangCopySID_OriginNumber": result = true; break;
                case "ProductQID_iUID": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "iLangProductQID_Name": result = true; break;
                case "UomQID_Name": result = true; break;
                case "iLangUomQID_Name": result = true; break;
                case "WarehouseQID_iUID": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "WarehouseQID_Description": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                case "KitQID_Name": result = true; break;
                case "iLangKitQID_Name": result = true; break;
                case "RootQID_Name": result = true; break;
                case "iLangRootQID_Name": result = true; break;
                case "BatID": result = true; break;
                case "iLangBatchQID_Description": result = true; break;
                case "ExpID": result = true; break;
                case "iLangBatchSID_Notes": result = true; break;
                case "SourceSID_Notes": result = true; break;
                case "iLangSourceSID_Notes": result = true; break;
                case "KeeperQID_Note": result = true; break;
                case "iLangKeeperQID_Note": result = true; break;
                case "ConfirmKeeperQID_Note": result = true; break;
                case "iLangConfirmKeeperQID_Note": result = true; break;
                case "ImpactWarehouseQID_iUID": result = true; break;
                case "ImpactWarehouseQID_Name": result = true; break;
                case "iLangImpactWarehouseQID_Name": result = true; break;
                case "RepQID_Name": result = true; break;
                case "iLangRepQID_Name": result = true; break;
                case "GranteeQID_Name": result = true; break;
                case "iLangGranteeQID_Name": result = true; break;
                case "ImpactQID_Name": result = true; break;
                case "iLangImpactQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "BarCode_BarCode": result = true; break;
                case "iLangBarCode_BarCode": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "BatchLot": result = true; break;
                case "BatchExpiredDate": result = true; break;
                case "BatP_ID": result = true; break;
                case "BatchQID_iUID": result = true; break;
                case "BatchQID_iVID": result = true; break;
                case "ImpactSign": result = true; break;
                case "ProductionDate": result = true; break;
                case "LocalImpactUnitCost": result = true; break;

                default: result = false; break;
            }
            return result;
        }

        bool AcceptProductCard(string name)
        {
            bool result = false;
            switch (name)
            {
                case "WarehouseQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "SID": result = true; break;
                case "BarCode": result = true; break;
                case "ProductQID": result = true; break;
                case "KitQID": result = true; break;
                case "RootQID": result = true; break;
                case "Decimal": result = true; break;
                case "CopySID": result = true; break;
                case "OriginNumber": result = true; break;
                case "UomQID": result = true; break;
                case "UomQuantity": result = true; break;
                case "PackageQID": result = true; break;
                case "PackageQuantity": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "ValueSeries": result = true; break;
                case "BatchQID": result = true; break;
                case "BatchSID": result = true; break;
                case "ExpiredDate": result = true; break;
                case "Quantity": result = true; break;
                case "UnitCost": result = true; break;
                case "Value1": result = true; break;
                case "Value2": result = true; break;
                case "Value3": result = true; break;
                case "TotalQuantity": result = true; break;
                case "TotalCost": result = true; break;
                case "ExtraCost": result = true; break;
                case "DateTime": result = true; break;
                case "AllocatedEndDateTime": result = true; break;
                case "RepQID": result = true; break;
                case "GranteeQID": result = true; break;
                case "ImpactWarehouseQID": result = true; break;
                case "ImpactQID": result = true; break;
                case "Impact": result = true; break;
                case "LocalImpactQuantity": result = true; break;
                case "ImpactQuantity": result = true; break;
                case "LocalOnHand": result = true; break;
                case "LocalAllocatedQuantity": result = true; break;
                case "LocalFreeQuantity": result = true; break;
                case "OnHand": result = true; break;
                case "AllocatedQuantity": result = true; break;
                case "FreeQuantity": result = true; break;
                case "SourceSID": result = true; break;
                case "KeeperQID": result = true; break;
                case "IsConfirmed": result = true; break;
                case "ConfirmKeeperQID": result = true; break;
                case "IsDeleted": result = true; break;
                case "IsClosed": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangBarCode": result = true; break;
                case "iLangOriginNumber": result = true; break;
                case "iLangValueSeries": result = true; break;
                case "iLangImpact": result = true; break;
                case "iLangNotes": result = true; break;
                case "TransactionQID_iUID": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "iLangPackageQID_Name": result = true; break;
                case "CopySID_OriginNumber": result = true; break;
                case "iLangCopySID_OriginNumber": result = true; break;
                case "ProductQID_iUID": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "iLangProductQID_Name": result = true; break;
                case "UomQID_Name": result = true; break;
                case "iLangUomQID_Name": result = true; break;
                case "WarehouseQID_iUID": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "WarehouseQID_Description": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                case "KitQID_Name": result = true; break;
                case "iLangKitQID_Name": result = true; break;
                case "RootQID_Name": result = true; break;
                case "iLangRootQID_Name": result = true; break;
                case "BatID": result = true; break;
                case "iLangBatchQID_Description": result = true; break;
                case "ExpID": result = true; break;
                case "iLangBatchSID_Notes": result = true; break;
                case "SourceSID_Notes": result = true; break;
                case "iLangSourceSID_Notes": result = true; break;
                case "KeeperQID_Note": result = true; break;
                case "iLangKeeperQID_Note": result = true; break;
                case "ConfirmKeeperQID_Note": result = true; break;
                case "iLangConfirmKeeperQID_Note": result = true; break;
                case "ImpactWarehouseQID_iUID": result = true; break;
                case "ImpactWarehouseQID_Name": result = true; break;
                case "iLangImpactWarehouseQID_Name": result = true; break;
                case "RepQID_Name": result = true; break;
                case "iLangRepQID_Name": result = true; break;
                case "GranteeQID_Name": result = true; break;
                case "iLangGranteeQID_Name": result = true; break;
                case "ImpactQID_Name": result = true; break;
                case "iLangImpactQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "BarCode_BarCode": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "BatchLot": result = true; break;
                case "BatchExpiredDate": result = true; break;
                case "BatP_ID": result = true; break;
                case "BatchQID_iUID": result = true; break;
                case "BatchQID_iVID": result = true; break;
                case "ImpactSign": result = true; break;
                case "ProductionDate": result = true; break;
                case "LocalImpactUnitCost": result = true; break;
                case "LocalImpactCost": result = true; break;
                case "LocalOnHandUnitCost": result = true; break;
                case "LocalOnHandCost": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptLifePath(string name)
        {
            bool result = false;
            switch (name)
            {
                case "Notes": result = true; break;
                case "TransactionQID_iUID": result = true; break;
                case "OnHand": result = true; break;
                case "LocalImpactQuantity": result = true; break;
                case "DateTime": result = true; break;
                case "ImpactQID_Name": result = true; break;
                case "BatchExpiredDate": result = true; break;
                case "TotalQuantity": result = true; break;
                case "WarehouseQID": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "WarehouseQID_Description": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "ProductQID_iUID": result = true; break;
                case "BatchLot": result = true; break;
                case "IsConfirmed": result = true; break;
                case "ProductQID": result = true; break;
                case "GranteeQID_Name": result = true; break;
                case "ValueQID": result = true; break;
                case "BatchQID": result = true; break;
                case "BatchSID": result = true; break;
                case "ImpactSign": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;

                default: result = false; break;
            }
            return result;
        }

        bool AcceptView(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "WarehouseQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "ProductQID": result = true; break;
                case "SID": result = true; break;
                case "Quantity": result = true; break;
                case "TotalQuantity": result = true; break;
                case "UnitCost": result = true; break;
                case "ExtraCost": result = true; break;
                case "ProductQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptItemCard(string name)
        {
            bool result = false;
            switch (name)
            {
                case "TransactionQID_iUID": result = true; break;
                case "iLangImpactWarehouseQID_Name": result = true; break;
                case "ImpactWarehouseQID_Name": result = true; break;
                //case "ImpactWarehouseQID_Name": result = true; break;
                case "WarehouseQID": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "WarehouseQID_Description": result = true; break;
                case "ImpactWarehouseQID": result = true; break;
                case "GranteeQID_Name": result = true; break;
                case "TransactionQID": result = true; break;
                case "LocalOnHand": result = true; break;
                case "DateTime": result = true; break;
                case "LocalImpactQuantity": result = true; break;
                case "ImpactQID_Name": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "BatchLot": result = true; break;
                case "BatchExpiredDate": result = true; break;
                case "Notes": result = true; break;
                default: result = false; break;
            }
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
    }
}
